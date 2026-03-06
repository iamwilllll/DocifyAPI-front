import { type ReactNode } from 'react';

type ModalProps = {
    className?: string;
    children: ReactNode;
    isModalVisible: boolean;
    changeModalVisibility: React.Dispatch<React.SetStateAction<boolean>>;
};

export function Modal({ className = '', children, isModalVisible, changeModalVisibility }: ModalProps) {
    return (
        <div
            className={`bg-modal fixed inset-0 items-center justify-center ${isModalVisible ? 'flex' : 'hidden'}`}
            onClick={() => changeModalVisibility(false)}
        >
            <div className={className} onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
}
