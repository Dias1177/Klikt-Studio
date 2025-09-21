import { LayoutDashboard, CreditCard, Users, MessageSquare, Package, FileText, BarChart3, Workflow, Search, Filter, Download, Settings, Shield, HelpCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function FinanceDashboard() {
  const data = [
    { name: "Jan", revenue: 4000 },
    { name: "Feb", revenue: 3000 },
    { name: "Mar", revenue: 5000 },
    { name: "Apr", revenue: 11000 },
    { name: "May", revenue: 7000 },
    { name: "Jun", revenue: 9000 },
    { name: "Jul", revenue: 7000 },
    { name: "Aug", revenue: 8000 },
    { name: "Sep", revenue: 2000 },
    { name: "Oct", revenue: 7000 },
    { name: "Nov", revenue: 9000 },
    { name: "Dec", revenue: 4000 }
  ];
  
  return (
    <div className="rounded-[10px] border border-gray-300 m-4 flex flex-col items-center justify-content h-[calc(100vh-2rem)] bg-gray-50">
      <div className="flex items-center justify-content w-full border-b border-gray-300">
        <div className="basis-1/6">
          <img className="ml-2 w-20" src="../public/images/logo2.png" />
        </div>
        <div className="relative flex w-full h-full items-left items-center justify-center border-x border-gray-300 basis-4/6">
          <Search className="absolute left-80 w-5 text-gray-400" />
          <input className="w-120 h-8 pl-22 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:outline-none focus:ring-2" type="text" placeholder="Search" /> 
        </div>
        <div className="basis-1/6">
          <img src="" alt="profile img" />
          <p>Dias Zhumatayev</p>
        </div>
      </div>

      <div className="flex items-center justify-center w-full flex-1">
        <div className="basis-1/6 h-full">
          <div className="relative flex flex-col items-left justify-left">
            <h3 className="font-bold text-gray-400 m-2">General</h3>
            <LayoutDashboard className="absolute left-2 top-12 w-5 text-gray-800"></LayoutDashboard>
            <button className="text-left hover:bg-indigo-100 mx-1 p-2 pl-7 rounded-lg">Dashboard</button>
            <CreditCard className="absolute left-2 top-22 w-5 text-gray-800"></CreditCard>
            <button className="text-left hover:bg-indigo-100 mx-1 p-2 pl-7 rounded-lg">Payment</button>
            <Users className="absolute left-2 top-32 w-5 text-gray-800"></Users>
            <button className="text-left hover:bg-indigo-100 mx-1 p-2 pl-7 rounded-lg">Customers</button>
            <MessageSquare className="absolute left-2 top-42 w-5 text-gray-800"></MessageSquare>
            <button className="text-left hover:bg-indigo-100 mx-1 p-2 pl-7 rounded-lg">Messages</button>
          </div>
          <div className="relative flex flex-col items-left justify-left border-y border-gray-300">
            <h3 className="font-bold text-gray-400 m-2">Tools</h3>
            <Package className="absolute left-2 top-12 w-5 text-gray-800"></Package>
            <button className="text-left hover:bg-indigo-100 mx-1 p-2 pl-7 rounded-lg">Product</button>
            <FileText className="absolute left-2 top-22 w-5 text-gray-800"></FileText>
            <button className="text-left hover:bg-indigo-100 mx-1 p-2 pl-7 rounded-lg">Invoice</button>
            <BarChart3 className="absolute left-2 top-32 w-5 text-gray-800"></BarChart3>
            <button className="text-left hover:bg-indigo-100 mx-1 p-2 pl-7 rounded-lg">Analytics</button>
            <Workflow className="absolute left-2 top-42 w-5 text-gray-800"></Workflow>
            <button className="text-left hover:bg-indigo-100 mx-1 p-2 pl-7 rounded-lg">Automation</button>
          </div>
          <div className="relative flex flex-col items-left justify-left">
            <h3 className="font-bold text-gray-400 m-2">Support</h3>
            <Settings className="absolute left-2 top-12 w-5 text-gray-800"></Settings>
            <button className="text-left hover:bg-indigo-100 mx-1 p-2 pl-7 rounded-lg">Settings</button>
            <Shield className="absolute left-2 top-22 w-5 text-gray-800"></Shield>
            <button className="text-left hover:bg-indigo-100 mx-1 p-2 pl-7 rounded-lg">Security</button>
            <HelpCircle className="absolute left-2 top-32 w-5 text-gray-800"></HelpCircle>
            <button className="text-left hover:bg-indigo-100 mx-1 p-2 pl-7 rounded-lg">Help</button>
          </div>
        </div>

        <div className="basis-5/6 h-full border-l border-gray-300">
          <div className="relative mt-6 flex items-center justify-center">
            <h1 className="ml-9 text-[28px] font-bold basis-9/11 text-[#5e00c3]">Dashboard</h1>
            <Filter className="absolute left-254 top-2 w-4 text-white"></Filter>
            <button className="border border-gray-300 mr-3 rounded-lg shadow-md cursor-pointer basis-1/11 bg-[#5e00c3] text-white hover:bg-[#5e00dd]">Filter</button>
            <Download className="absolute left-283 top-2 w-4 text-white"></Download>
            <button className="border border-gray-300 mr-5 rounded-lg shadow-md cursor-pointer basis-1/11 bg-[#5e00c3] text-white hover:bg-[#5e00dd]">Export</button>
          </div>

          <div className="mt-5 flex items-center justify-center gap-5">
            <div className="border-2 border-t-20 border-[#7a53aa] font-bold hover:scale-105 transition duration-200 shadow-md bg-white p-3 w-95 h-30 rounded-lg">
              <p className="text-gray-500 text-sm">Total view</p>
              <p className="text-indigo-600 text-2xl font-bold text-[36px]">5,346 <span className="rounded-sm p-0.5 bg-green-100 border text-sm text-green-500">+13%</span></p>
            </div>
            <div className="border-2 border-t-20 border-[#7a53aa] font-bold hover:scale-105 transition duration-200 shadow-md bg-white p-3 w-95 h-30 rounded-lg">
              <p className="text-gray-500 text-sm">Total revenue</p>
              <p className="text-indigo-600 text-2xl font-bold text-[36px]">23,004$ <span className="rounded-sm p-0.5 bg-green-100 border text-sm text-green-500">+53%</span></p>
            </div>
            <div className="border-2 border-t-20 border-[#7a53aa] font-bold hover:scale-105 transition duration-200 shadow-md bg-white p-3 w-95 h-30 rounded-lg">
              <p className="text-gray-500 text-sm">Bounce rate</p>
              <p className="text-red-600 text-2xl font-bold text-[36px]">79% <span className="rounded-sm p-0.5 bg-red-500 border text-sm text-red-800">High risk</span></p>
            </div>
          </div>

          <div className="p-4 border border-gray-300 rounded-xl shadow-md m-9 mt-9 w-280 h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#4F46E5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FinanceDashboard;