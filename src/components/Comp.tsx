import React from "react";

type TextoProps = {
    Abece: string;
}

const NuevoTexto: React.FC<TextoProps> = ({Abece}) => {
    return(
        <div>{Abece}</div>
    );
}

export default NuevoTexto;
