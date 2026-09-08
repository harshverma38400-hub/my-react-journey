
type props={
    name:string;
}


export default function User({name}:props) {    // ya bheje ga bhi or lega bhi props
  return (
    <div>
        Hello {name}
    </div>
  )
}
