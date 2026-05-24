import axios from 'axios';
import { useState } from 'react';

import Sidebar from '../components/Sidebar';

function Payslip() {

    const [employeeId, setEmployeeId] = useState('');
    const [month, setMonth] = useState('');
    const [data, setData] = useState(null);

    const generatePayslip = async () => {

        try {

            const res = await axios.get(
                `http://localhost:5000/payslip/${employeeId}/${month}`
            );

            setData(res.data);

        } catch (error) {

            alert(error.response?.data?.message || "Error");
        }
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="flex min-h-screen bg-gray-100">

            <Sidebar />

            <div className="flex-1 p-10">

                <h1 className="text-3xl font-bold mb-6">
                    Employee Payslip
                </h1>

                {/* INPUTS */}
                <div className="bg-white p-6 rounded-xl shadow-md mb-6">

                    <input
                        type="text"
                        placeholder="Employee ID"
                        value={employeeId}
                        onChange={(e) => setEmployeeId(e.target.value)}
                        className="border p-3 rounded mr-3"
                    />

                    <input
                        type="month"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        className="border p-3 rounded mr-3"
                    />

                    <button
                        onClick={generatePayslip}
                        className="bg-blue-600 text-white px-6 py-3 rounded"
                    >
                        Generate
                    </button>

                </div>

                {/* PAYSLIP */}
                {data && (
                    <div className="bg-white p-8 rounded-xl shadow-md">

                        <h2 className="text-2xl font-bold mb-4">
                            SmartPark Payslip
                        </h2>

                        <p><b>Name:</b> {data.FirstName} {data.LastName}</p>
                        <p><b>Position:</b> {data.PositionName}</p>
                        <p><b>Department:</b> {data.DepartmentName}</p>
                        <p><b>Month:</b> {data.MonthPaid}</p>

                        <hr className="my-4" />

                        <p><b>Gross Salary:</b> {data.GrossSalary}</p>
                        <p><b>Deduction:</b> {data.TotalDeduction}</p>

                        <h3 className="text-xl font-bold text-green-600 mt-3">
                            Net Salary: {data.NetSalary}
                        </h3>

                        <button
                            onClick={handlePrint}
                            className="mt-5 bg-green-600 text-white px-6 py-3 rounded"
                        >
                            Print Payslip
                        </button>

                    </div>
                )}

            </div>

        </div>
    );
}

export default Payslip;

