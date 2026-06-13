import {useCallback, useEffect, useRef, useState} from 'react';
import {Area, Column} from '@ant-design/charts';
import {App, Button, Card, Checkbox, Form, InputNumber, Modal, Segmented, Slider, Spin, Typography} from 'antd';
import {ReloadOutlined} from '@ant-design/icons';
import {useStats, type ActiveRentalsPoint, type RentalsPerMonthPoint} from '../../hooks/api/useStats';
import {useAdmin, DEFAULT_SEED_CONFIG, type SeedConfig} from '../../hooks/api/useAdmin';
import {RENTAL_STATUS_META} from '../../components/rentalStatusMeta';
import type {RentalStatus} from '../../hooks/api/useRentals';

const ACTIVE_SERIES: RentalStatus[] = ['PENDING', 'SENT', 'DELIVERED'];
const ACTIVE_COLORS = ACTIVE_SERIES.map(s => RENTAL_STATUS_META[s].chartColor);

const TERMINAL_SERIES: RentalStatus[] = ['RETURNED', 'CANCELLED', 'LOST'];
const TERMINAL_COLORS = TERMINAL_SERIES.map(s => RENTAL_STATUS_META[s].chartColor);

const MONTH_OPTIONS = [
    {label: '3M', value: 3},
    {label: '6M', value: 6},
    {label: '1Y', value: 12},
    {label: '2Y', value: 24},
];

const ACTIVE_WINDOW_OPTIONS = [
    {label: '1D',  value: 1440},
    {label: '3D',  value: 4320},
    {label: '7D',  value: 10080},
    {label: '14D', value: 20160},
    {label: '30D', value: 43200},
    {label: '90D', value: 129600},
];

export default function StatisticsPage() {
    const {rentalsPerMonth, activeRentalsOverTime} = useStats();
    const {resetDatabase} = useAdmin();
    const {message} = App.useApp();

    const [monthly, setMonthly] = useState<RentalsPerMonthPoint[]>([]);
    const [active, setActive] = useState<ActiveRentalsPoint[]>([]);
    const [monthsRange, setMonthsRange] = useState<number>(12);
    const [activeWindow, setActiveWindow] = useState<number>(10080);
    const [loading, setLoading] = useState(false);
    const [resetting, setResetting] = useState(false);
    const [resetOpen, setResetOpen] = useState(false);
    const [resetForm] = Form.useForm<SeedConfig>();
    const loadSeq = useRef(0);

    const load = useCallback(async () => {
        const seq = ++loadSeq.current;
        setLoading(true);
        try {
            const [m, a] = await Promise.all([
                rentalsPerMonth(monthsRange),
                activeRentalsOverTime(activeWindow),
            ]);
            if (seq !== loadSeq.current) return;
            setMonthly(m);
            setActive(a);
        } finally {
            if (seq === loadSeq.current) setLoading(false);
        }
    }, [rentalsPerMonth, activeRentalsOverTime, monthsRange, activeWindow]);

    useEffect(() => { void load(); }, [load]);

    const openReset = () => {
        resetForm.setFieldsValue(DEFAULT_SEED_CONFIG);
        setResetOpen(true);
    };

    const handleReset = async () => {
        const cfg = await resetForm.validateFields();
        setResetting(true);
        setResetOpen(false);
        try {
            const res = await resetDatabase(cfg);
            message.success(res.message ?? 'Database reset.');
            await load();
        } finally {
            setResetting(false);
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <Typography.Title level={2} className="mb-0!">Statistics</Typography.Title>
                <Button danger icon={<ReloadOutlined/>} loading={resetting} onClick={openReset}>
                    Reset DB with sample data
                </Button>
            </div>

            <Spin spinning={loading}>
                <div className="flex flex-col gap-6">
                    <Card
                        title="Rentals per month"
                        extra={
                            <Segmented<number>
                                value={monthsRange}
                                onChange={setMonthsRange}
                                options={MONTH_OPTIONS}
                            />
                        }
                    >
                        <Column
                            data={monthly}
                            xField="month"
                            yField="count"
                            colorField="status"
                            stack
                            autoFit
                            theme="classicDark"
                            height={400}
                            scale={{color: {domain: TERMINAL_SERIES, range: TERMINAL_COLORS}}}
                            axis={{
                                x: {labelFormatter: (v: string) => {
                                    const [y, m] = v.split('-');
                                    return `${m}/${y.slice(2)}`;
                                }},
                                y: {labelFormatter: (v: number) => String(Math.round(v))},
                            }}
                            label={false}
                            style={{fillOpacity: 0.85}}
                        />
                    </Card>

                    <Card
                        title="Active rentals over time"
                        extra={
                            <Segmented<number>
                                value={activeWindow}
                                onChange={setActiveWindow}
                                options={ACTIVE_WINDOW_OPTIONS}
                            />
                        }
                    >
                        <Area
                            data={active}
                            xField="ts"
                            yField="count"
                            colorField="status"
                            stack
                            autoFit
                            theme="classicDark"
                            height={400}
                            scale={{color: {domain: ACTIVE_SERIES, range: ACTIVE_COLORS}}}
                            axis={{x: {label: false, tick: false}, y: {labelFormatter: (v: number) => String(Math.round(v))}}}
                            style={{fillOpacity: 0.75}}
                        />
                    </Card>
                </div>
            </Spin>

            <Modal
                title="Reset database with sample data"
                open={resetOpen}
                okText="Reset"
                okButtonProps={{danger: true}}
                confirmLoading={resetting}
                onCancel={() => setResetOpen(false)}
                onOk={handleReset}
            >
                <p className="mb-4! text-gray-400">
                    This deletes all users, items and rentals, then re-seeds sample data.
                    Fixed accounts (<code>admin</code>, <code>user1..3</code>, <code>suspended1</code>) are always re-created.
                </p>
                <Form form={resetForm} layout="vertical" initialValues={DEFAULT_SEED_CONFIG}>
                    <Form.Item
                        name="customers"
                        label="Number of customers"
                        rules={[{required: true}, {type: 'number', min: 1, message: 'At least 1 customer required'}]}
                    >
                        <InputNumber min={1} max={500} className="w-full!"/>
                    </Form.Item>
                    <Form.Item name="suspended" label="Number of suspended customers" rules={[{required: true}]}>
                        <InputNumber min={0} max={500} className="w-full!"/>
                    </Form.Item>
                    <Form.Item name="items" label="Number of items" rules={[{required: true}]}>
                        <InputNumber min={1} max={5000} className="w-full!"/>
                    </Form.Item>
                    <Form.Item name="seedRentals" valuePropName="checked">
                        <Checkbox>Seed rentals</Checkbox>
                    </Form.Item>
                    <Form.Item shouldUpdate={(p, c) => p.seedRentals !== c.seedRentals} noStyle>
                        {({getFieldValue}) => {
                            const enabled = getFieldValue('seedRentals');
                            return (
                                <>
                                    <Form.Item name="rentalsPerCustomer" label="Rentals per customer">
                                        <InputNumber min={0} max={1000} disabled={!enabled} className="w-full!"/>
                                    </Form.Item>
                                    <Form.Item name="cancelledPct" label="Cancelled %">
                                        <Slider
                                            min={0}
                                            max={100}
                                            disabled={!enabled}
                                            marks={{0: '0%', 50: '50%', 100: '100%'}}
                                            tooltip={{formatter: v => `${v}%`}}
                                        />
                                    </Form.Item>
                                    <Form.Item name="lostPct" label="Lost %">
                                        <Slider
                                            min={0}
                                            max={100}
                                            disabled={!enabled}
                                            marks={{0: '0%', 50: '50%', 100: '100%'}}
                                            tooltip={{formatter: v => `${v}%`}}
                                        />
                                    </Form.Item>
                                </>
                            );
                        }}
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
