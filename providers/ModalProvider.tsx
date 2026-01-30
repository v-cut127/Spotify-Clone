"use client";

import AuthModal from "@/components/AuthModal";
import { useEffect, useState } from "react";
import Modal from "@/components/Modal";

const ModalProvider: React.FC<{}> = ({}) => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);
    if (!isMounted) {
        return null;
    }

    return (
        <>
        <AuthModal/>
        </>
    );
}

export default ModalProvider;