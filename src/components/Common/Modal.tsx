import { type ReactNode } from 'react';

type ModalProps = {
    className?: string;
    isModalVisible: boolean;
    changeModalVisibility: React.Dispatch<React.SetStateAction<boolean>>;
    children: ReactNode;
};

export function Modal({ className = '', children, isModalVisible, changeModalVisibility }: ModalProps) {
    return (
        <>
            {isModalVisible && (
                <div
                    className={`bg-modal fixed inset-0 z-10000 flex size-full items-center justify-center`}
                    onClick={() => changeModalVisibility(false)}
                >
                    <div className={className} onClick={(e) => e.stopPropagation()}>
                        {children}
                    </div>
                </div>
            )}
        </>
    );
}
