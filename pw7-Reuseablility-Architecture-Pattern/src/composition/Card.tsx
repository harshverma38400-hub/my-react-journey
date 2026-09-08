import "./Card.css"
// this is composition


type cardprops={

    title:string;
    children:React.ReactNode
  }

export default function Card({title,children} :cardprops) {
    return (
      <div className="card">
  
         <h1>{title}</h1>
         <h2>{children}</h2>
      </div>
    )
  }
  
