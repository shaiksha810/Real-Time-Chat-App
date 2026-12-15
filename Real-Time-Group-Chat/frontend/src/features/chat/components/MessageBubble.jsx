import { Check, CheckCheck } from "lucide-react";

const MessageBubble = ({ message }) => {

    const {
        content,
        isMine,
        time,
        isRead
    } = message;

    return (

        <div className={`flex ${
            isMine ? "justify-end" : "justify-start"
        }`}>

            <div className={`max-w-[75%] rounded-xl px-4 py-2 ${
                isMine
                    ? "bg-[#005c4b] rounded-tr-none"
                    : "bg-[#202c33] rounded-tl-none"
            }`}>

                <p className="text-sm wrap-break-word whitespace-pre-wrap">
                    {content}
                </p>

                <div className="flex items-center justify-end gap-1 mt-1">

                    <span className="text-[11px] text-[#aebac1]">
                        {time}
                    </span>

                    {isMine && (

                        isRead ? (

                            <CheckCheck
                                size={15}
                                className="text-sky-400"
                            />

                        ) : (

                            <Check
                                size={15}
                                className="text-[#aebac1]"
                            />

                        )

                    )}

                </div>

            </div>

        </div>

    );
};

export default MessageBubble;