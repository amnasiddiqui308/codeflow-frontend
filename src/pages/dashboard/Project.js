import React, { useState } from "react";
import { Trash2, SquareArrowUp, AlertCircle } from "lucide-react";

const Project = ({ id, name, description, onDelete }) => {
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const handleDeleteClick = () => {
        setShowDeleteModal(true);
    };

    const handleCancelDelete = () => {
        setShowDeleteModal(false);
    };

    const handleConfirmDelete = async () => {
        try {
            // Call the onDelete function passed from parent component
            if (onDelete) {
                await onDelete(id);
            }
            
            // Close the modal
            setShowDeleteModal(false);
        } catch (error) {
            console.error("Error deleting project:", error);
            // Handle error (show error message)
        }
    };

    return (
        <div className="bg-[#2D2D2D] rounded-sm p-6 w-full shadow-md hover:shadow-lg transition-shadow duration-300 relative">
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
                <button 
                    className="p-1 hover:bg-[#3D3D3D] rounded transition-all"
                    onClick={handleDeleteClick}
                >
                    <Trash2 size={18} className="text-gray-400 hover:text-red-500" />
                </button>
                <button className="p-1 hover:bg-[#3D3D3D] rounded transition-all">
                    <SquareArrowUp size={18} className="text-gray-400 hover:text-green-500" />
                </button>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-[#2D2D2D] rounded-md p-6 w-96 shadow-lg">
                        <div className="flex items-center gap-3 mb-4">
                            <AlertCircle size={24} className="text-red-500" />
                            <h3 className="text-lg font-semibold">Delete Project</h3>
                        </div>
                        
                        <p className="text-gray-300 mb-6">
                            Are you sure you want to delete "{name}"? This action cannot be undone.
                        </p>
                        
                        <div className="flex justify-end gap-3">
                            <button 
                                className="px-4 py-2 rounded bg-[#3D3D3D] hover:bg-[#4D4D4D] text-gray-300"
                                onClick={handleCancelDelete}
                            >
                                Cancel
                            </button>
                            <button 
                                className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                                onClick={handleConfirmDelete}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Project;