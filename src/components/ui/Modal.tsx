import * as React from 'react'
import {Dialog, DialogBackdrop, DialogPanel, DialogTitle} from '@headlessui/react'
import Button from "./Button.tsx";
import {defaultTheme, Provider,} from "@adobe/react-spectrum";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


function Modal() {
    const [isOpen, setIsOpen] = React.useState(false)

    const [dateRange, setDateRange] = React.useState<[Date | null, Date | null]>([
        null,
        null,
    ]);
    const [startDate, endDate] = dateRange;

    return (
            <>
                <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
                <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
                    <DialogBackdrop className="fixed inset-0 bg-black/30" />

                    <Provider theme={defaultTheme}>
                    <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                        <DialogPanel className="max-w-lg space-y-4 border bg-white p-12">
                            <DialogTitle className="font-bold">Deactivate account</DialogTitle>
                            <div className="h-54 w-100">
                                ----
                                <DatePicker
                                    startDate={startDate}
                                    endDate={endDate}
                                    onChange={setDateRange}
                                    selectsRange
                                    isClearable
                                />
                                ---
                            </div>
                            <div className="flex gap-4">
                                <Button onClick={() => setIsOpen(false)}>Cancel</Button>
                                <Button onClick={() => setIsOpen(false)}>Deactivate</Button>
                            </div>
                        </DialogPanel>
                    </div>
                    </Provider>
                </Dialog>
            </>
    )
}

export default Modal;