import { memo } from "react";

const ButtonSer = memo(function ButtonSer({ name, Icon }) {
    return (
        <article className="flex items-center shrink-0 gap-2 p-2 bg-black rounded-lg border border-white/20">
            <Icon className="w-4 h-4 text-white-400" />
            <span className="text-sm text-white">{name}</span>
        </article>
    )
});

export default ButtonSer;
