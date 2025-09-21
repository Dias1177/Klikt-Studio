import { Home, CheckSquare, Wallet, Factory, Search, Plus, Clock, AlertCircle, MessagesSquare } from "lucide-react";

function ProjectsPage() {
  return (
    <div className="font-[gilroy] w-full h-screen flex items-center justify-center">
      <div className="w-50 h-full bg-[#142020] flex flex-col">
        <div className="border border-b-white basis-1/9">
          <img className="h-15 m-2" src="../public/images/logo2.png" />
        </div>
        <div className="relative flex flex-col gap-2 p-6 pl-0 text-gray-400">
          <button className="group flex items-center gap-2 w-full h-12 px-3 rounded-lg hover:bg-indigo-800 hover:text-white transition duration-200">
            <Home className="w-5 h-5 group-hover:text-white transition duration-200" />
            <span className="font-[dela]">Home</span>
          </button>
          <button className="group flex items-center gap-2 w-full h-12 px-3 rounded-lg hover:bg-indigo-800 hover:text-white transition duration-200">
            <CheckSquare className="w-5 h-5 group-hover:text-white transition duration-200" />
            <span className="font-[dela]">Tasks</span>
          </button>
          <button className="group flex items-center gap-2 w-full h-12 px-3 rounded-lg hover:bg-indigo-800 hover:text-white transition duration-200">
            <Wallet className="w-5 h-5 group-hover:text-white transition duration-200" />
            <span className="font-[dela]">Accounting</span>
          </button>
          <button className="group flex items-center gap-2 w-full h-12 px-3 rounded-lg hover:bg-indigo-800 hover:text-white transition duration-200">
            <Factory className="w-5 h-5 group-hover:text-white transition duration-200" />
            <span className="font-[dela]">Production</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col w-full h-full">
        <div className="font-[dela] basis-1/9 border-b border-b-gray-300 flex items-center justify-left text-2xl pl-5">
          Project Management
        </div>
        <div className="relative basis-1/9 border-b border-b-gray-300 flex items-center justify-left text-2xl pl-5">
          <p className="font-[dela]">Projects <span className="text-[14px] text-gray-600 pl-8">Members:</span></p>
          <div className="absolute text-white left-52 top-7 rounded-full w-8 h-8 bg-yellow-600 text-lg text-center">PE</div>
          <div className="absolute text-white left-58 top-7 rounded-full w-8 h-8 bg-blue-900 text-lg text-center">AS</div>
          <div className="absolute text-white left-64 top-7 rounded-full w-8 h-8 bg-orange-900 text-lg text-center">LD</div>
          <div className="absolute text-white left-70 top-7 rounded-full w-8 h-8 bg-blue-400 text-lg text-center">MU</div>
          <div className="absolute text-white left-76 top-7 rounded-full w-8 h-8 bg-green-900 text-lg text-center">KL</div>
        </div>
        <div className="relative">
          <Search className="absolute left-8 top-8 w-5 h-5 text-gray-600" />
          <input className="m-5 mt-5 pl-10 h-10 w-330 rounded-lg border border-gray-300 focus:ring-indigo-500 focus:outline-none focus:ring-2" type="text" placeholder="Search" />
        </div>

        <div className="flex items-center justify-between mx-5">

          <div className="flex flex-col justify-between bg-gray-50 w-80 h-115 rounded-xl border border-gray-400">
            <div className="relative m-5 mb-2 h-10 p-1 pl-2 text-lg bg-white border border-gray-400 rounded-[4px]">
              <Plus className="absolute text-gray-700 w-5 h-5 left-60 top-2" />
              <p>New</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-gray-400 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0986</p>
              <p className="mb-2">Frontend</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-gray-400 bg-gray-200 rounded-sm">17 June 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-37 text-yellow-300" />
              <p className="text-right text-sm pr-2 pt-3">Medium priority</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-gray-400 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0987</p>
              <p className="mb-2">Backend</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-gray-400 bg-gray-200 rounded-sm">3 Jule 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-43 text-red-500" />
              <p className="text-right text-sm pr-2 pt-3">High priority</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-gray-400 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0988</p>
              <p className="mb-2">Product</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-gray-400 bg-gray-200 rounded-sm">11 June 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-44 text-indigo-300" />
              <p className="text-right text-sm pr-2 pt-3">Low priority</p>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-indigo-50 w-80 h-115 rounded-xl border border-blue-600">
            <div className="relative m-5 mb-2 h-10 p-1 pl-2 text-lg bg-white border border-blue-600 rounded-[4px]">
              <Plus className="absolute text-gray-700 w-5 h-5 left-60 top-2" />
              <p>Started</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-blue-600 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0986</p>
              <p className="mb-2">Frontend</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-blue-600 bg-indigo-50 rounded-sm">17 June 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-37 text-yellow-300" />
              <p className="text-right text-sm pr-2 pt-3">Medium priority</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-blue-600 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0987</p>
              <p className="mb-2">Backend</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-blue-600 bg-indigo-50 rounded-sm">3 Jule 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-43 text-red-500" />
              <p className="text-right text-sm pr-2 pt-3">High priority</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-blue-600 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0988</p>
              <p className="mb-2">Product</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-blue-600 bg-indigo-50 rounded-sm">11 June 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-44 text-indigo-300" />
              <p className="text-right text-sm pr-2 pt-3">Low priority</p>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-red-50 w-80 h-115 rounded-xl border border-red-600">
            <div className="relative m-5 mb-2 h-10 p-1 pl-2 text-lg bg-white border border-red-600 rounded-[4px]">
              <Plus className="absolute text-gray-700 w-5 h-5 left-60 top-2" />
              <p>In Progress</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-red-600 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0986</p>
              <p className="mb-2">Frontend</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-red-600 bg-red-50 rounded-sm">17 June 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-37 text-yellow-300" />
              <p className="text-right text-sm pr-2 pt-3">Medium priority</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-red-600 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0987</p>
              <p className="mb-2">Backend</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-red-600 bg-red-50 rounded-sm">3 Jule 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-43 text-red-500" />
              <p className="text-right text-sm pr-2 pt-3">High priority</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-red-600 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0988</p>
              <p className="mb-2">Product</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-red-600 bg-red-50 rounded-sm">11 June 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-44 text-indigo-300" />
              <p className="text-right text-sm pr-2 pt-3">Low priority</p>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-yellow-50 w-80 h-115 rounded-xl border border-yellow-600">
            <div className="relative m-5 mb-2 h-10 p-1 pl-2 text-lg bg-white border border-yellow-600 rounded-[4px]">
              <Plus className="absolute text-gray-700 w-5 h-5 left-60 top-2" />
              <p>Done</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-yellow-600 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0986</p>
              <p className="mb-2">Frontend</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-yellow-600 bg-yellow-50 rounded-sm">17 June 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-37 text-yellow-300" />
              <p className="text-right text-sm pr-2 pt-3">Medium priority</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-yellow-600 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0987</p>
              <p className="mb-2">Backend</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-yellow-600 bg-yellow-50 rounded-sm">3 Jule 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-43 text-red-500" />
              <p className="text-right text-sm pr-2 pt-3">High priority</p>
            </div>
            <div className="relative mx-5 mb-2 h-35 pl-2 border border-yellow-600 bg-white rounded-[4px]">
              <p className="text-[13px] text-gray-500">TSK-0988</p>
              <p className="mb-2">Product</p>
              <Clock className="absolute top-14 left-3 w-4 h-4 text-gray-800" />
              <p className="w-30 pl-6 border border-yellow-600 bg-yellow-50 rounded-sm">11 June 2025</p>
              <MessagesSquare className="absolute top-23 left-3 w-4 h-4 text-gray-800" />
              <AlertCircle className="absolute w-4 h-4 top-23 left-44 text-indigo-300" />
              <p className="text-right text-sm pr-2 pt-3">Low priority</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectsPage;