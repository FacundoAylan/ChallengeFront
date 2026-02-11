import type { ReactNode, Dispatch, SetStateAction } from "react";
import { useEffect, useCallback } from "react";
import Button from "../Button/Button";

interface ModalProps {
    children: ReactNode;
    openModal: boolean;
    setOpenModal: Dispatch<SetStateAction<boolean>>;
    title?: string;
}

const Modal = ({ children, openModal, setOpenModal, title }: ModalProps) => {
    const closeModal = useCallback(() => {
        setOpenModal(false);
    }, [setOpenModal]);

    useEffect(() => {
        if (!openModal) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeModal();
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [openModal, closeModal]);

    if (!openModal) return null;

    return (
    <div
        className="fixed inset-0 z-50 
        flex justify-center items-center 
        bg-black/40 backdrop-blur-sm 
        transition-opacity duration-300"
        onClick={closeModal}
        role="dialog"
        aria-modal="true"
    >
        <div
            className="relative w-11/12 max-w-lg max-h-[80%] p-6 
            bg-white rounded-lg shadow-lg animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
        >
        <Button
            className="absolute top-3 right-3 text-red-600 font-bold hover:text-red-800 transition"
            onClick={closeModal}
            aria-label="Cerrar modal"
        >
            ✕
        </Button>

        {title && <h2 className="text-xl font-semibold mb-4">{title}</h2>}

        <div className="overflow-y-auto max-h-[60vh]">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
