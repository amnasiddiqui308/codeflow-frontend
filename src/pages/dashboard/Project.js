import React from "react";
import { Trash2, SquareArrowUp } from "lucide-react";


const Project = ({ name, description }) => {
    return (
        <div className="bg-[#2D2D2D] rounded-sm p-6 w-full shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-900 rounded flex items-center justify-center text-xl">
                    P
                </div>
                <div>
                    <h3 className="text-lg font-semibold hover:cursor-pointer hover:underline">{name}</h3>
                    <p className="text-sm text-gray-400">{description}</p>
                </div>
            </div>

            <div className="flex justify-end gap-2">
                <button className="p-1 hover:bg-[#3D3D3D] rounded transition-all">
                    <Trash2 size={18} className="text-gray-400 hover:text-red-500" />
                </button>
                <button className="p-1 hover:bg-[#3D3D3D] rounded transition-all">
                    <SquareArrowUp size={18} className="text-gray-400 hover:text-green-500" />
                </button>
            </div>
        </div>
    );
};

export default Project;