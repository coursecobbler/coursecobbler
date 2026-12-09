import { useId, useEffect, useRef } from "react";

type InteractionCardProps = {
    question:string;
    options:unknown[];
    onAnswer:(index:number)=>void;
};

export function InteractionCard({question,options,onAnswer}:InteractionCardProps){
    const questionId = useId();
    const dialogRef = useRef<HTMLDialogElement>(null);
    useEffect(()=>{
        const dialog = dialogRef.current;
        if (!dialog || dialog.open) return;
        dialog.showModal();
    },[]);

    const openDialog = () => {
        const dialog = dialogRef.current;
        if (!dialog || dialog.open) return;
        dialog.showModal();
    };

    return(  
        <dialog ref={dialogRef} onClose={openDialog} aria-labelledby={questionId} onCancel={(e) => e.preventDefault()}>
            <p id={questionId}>{question}</p>
            {options.map((option, index)=><button key={index} type="button" onClick={()=>onAnswer(index)}>{String(option)}</button>)}
        </dialog>
    );
}
