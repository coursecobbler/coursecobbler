

type InteractionCardProps = {
    question:string;
    options:unknown[];
    onAnswer:()=>void;
};

export function InteractionCard({question,options,onAnswer}:InteractionCardProps){

    return(  
        <div>
            <p>{question}</p>
            {options.map((option, index)=><button key={index} type="button" onClick={()=>onAnswer()}>{String(option)}</button>)}
        </div>
    );
}
