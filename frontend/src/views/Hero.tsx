
const colors = {
    green: "#172525",
    lighGreen: "#cbdca6",
    blaco: "#f0ede4",
    greensecond: "#004743",

}

export default function Hero () {
    return (
        <>
           <div className={`text-2xl text-[${colors.green}]`}>
            <p>Movilidad que transforma tu ciudad</p>
           </div>
        </>
    )
}