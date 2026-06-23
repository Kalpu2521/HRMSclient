import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog.jsx"
import { useState } from "react"

const Employees = () => {
  const initialEmployees = [
    {
      empid: "EMP-001",
      empName: "Aarav Sharma",
      empEmail: "aarav.sharma@example.com",
      empMobileNo: "9876543210",
      empDept: "HR",
      empJoiningDate: "2024-01-15",
      DOB: "1995-08-12",
    },
    {
      empid: "EMP-002",
      empName: "Neha Verma",
      empEmail: "neha.verma@example.com",
      empMobileNo: "9123456780",
      empDept: "Finance",
      empJoiningDate: "2023-09-20",
      DOB: "1994-04-03",
    },
    {
      empid: "EMP-003",
      empName: "Ayush Pandey",
      empEmail: "Ayush.pandey@example.com",
      empMobileNo: "9988776655",
      empDept: "IT",
      empJoiningDate: "2022-06-10",
      DOB: "1992-11-25",
    },
  ]

  const [employees, setEmployees] = useState(initialEmployees)

  const [empData, setEmpData] = useState({
    empid: "",
    empName: "",
    empEmail: "",
    empMobileNo: "",
    empDept: "",
    empJoiningDate: "",
    DOB: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setEmpData((currentEmpData) => ({
      ...currentEmpData,
      [name]: value,
    }))
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    setEmployees((currentEmployees) => [
      ...currentEmployees,
      empData,
    ])
    setEmpData({
      empid: "",
      empName: "",
      empEmail: "",
      empMobileNo: "",
      empDept: "",
      empJoiningDate: "",
      DOB: "",
    })
  }

  return (
    <>
      <div>
        <Dialog>
          <div className="text-end">
            <DialogTrigger className="h-10 w-50 rounded-2xl bg-blue-500 text-white">
              Add Employee
            </DialogTrigger>
          </div>
          <DialogContent className="h-150 overflow-scroll scroll-smooth">
            <DialogHeader>
              <DialogTitle>Add Employee</DialogTitle>
              <DialogDescription asChild>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="mb-2 block font-bold text-black">Employee ID</label>
                    <input
                      type="text"
                      placeholder="Enter employee id"
                      name="empid"
                      value={empData.empid}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-bold text-black">Employee Name</label>
                    <input
                      type="text"
                      placeholder="Enter employee name"
                      name="empName"
                      value={empData.empName}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-bold text-black">Employee Email</label>
                    <input
                      type="email"
                      placeholder="Enter employee email"
                      name="empEmail"
                      value={empData.empEmail}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-bold text-black">Employee Mobile No</label>
                    <input
                      type="text"
                      placeholder="Enter employee mobile no"
                      name="empMobileNo"
                      value={empData.empMobileNo}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-bold text-black">Employee Department</label>
                    <input
                      type="text"
                      placeholder="Enter employee department"
                      name="empDept"
                      value={empData.empDept}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-bold text-black">Employee Joining Date</label>
                    <input
                      type="date"
                      name="empJoiningDate"
                      value={empData.empJoiningDate}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-bold text-black">Employee Date of Birth</label>
                    <input
                      type="date"
                      name="DOB"
                      value={empData.DOB}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  <button type="submit" className="mt-4 h-10 w-50 rounded-2xl bg-green-500 text-white cursor-pointer">
                    Submit
                  </button>
                </form>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>  
                <th className="px-4 py-3 font-semibold">Emp Id</th>
                <th className="px-4 py-3 font-semibold">Emp Name</th>
                <th className="px-4 py-3 font-semibold">Emp Email</th>
                <th className="px-4 py-3 font-semibold">Emp Mobile No</th>
                <th className="px-4 py-3 font-semibold">Emp Department</th>
                <th className="px-4 py-3 font-semibold">Emp Joining Date</th>
                <th className="px-4 py-3 font-semibold">Emp DOB</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
              {employees.map((employee) => (
                <tr key={employee.empid} className="hover:bg-slate-50">
                  <td className="px-4 py-3">{employee.empid}</td>
                  <td className="px-4 py-3">{employee.empName}</td>
                  <td className="px-4 py-3">{employee.empEmail}</td>
                  <td className="px-4 py-3">{employee.empMobileNo}</td>
                  <td className="px-4 py-3">{employee.empDept}</td>
                  <td className="px-4 py-3">{employee.empJoiningDate}</td>
                  <td className="px-4 py-3">{employee.DOB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default Employees