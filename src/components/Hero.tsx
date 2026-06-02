import Typewriter from "../assets/Typewriter";
// import "../css/hero.css"
  

export default function Hero(props : { title: string; description?: string; backgroundUrl?: string }) {
  const bgUrl = props.backgroundUrl || "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780443211/COUPLES_PORTRAITS_48_i9h3zu.jpg";
  return (
    <div
      className="hero text-white flex flex-col justify-center h-dvh md:justify-end items-start text-center p-10 md:p-36 bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(${bgUrl})`, 
        backgroundSize: "cover",
        backgroundPosition: "center",
        
      }}
    >
      <div className="max-w-7xl">
        <h1 className="text-4xl sm:text-7xl mt-72"> <Typewriter text={props.title} /></h1>
        {props.description && <p className="sm:text-xl"><Typewriter text={props.description} delay={2000}/></p>}
      </div>
    </div>
  );
}

