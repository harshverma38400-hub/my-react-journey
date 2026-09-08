


export default function WithLoading<p>(Component :React.ComponentType<p>) {    // p ek generic type placeholder hai ya jo ((User) vala jo as a props le rha hai  function User({name}:props) ya wala part )
  return (    function EnhancedComponent (props :p & {loggin :boolean})  // component ko enhance krr rha hai
  {
    if(props.loggin){                // loading={true}
        return  <h1>Loading........</h1>
    }
      
    return<Component  {...props}/>                      // iska mtlb hai ki ya (User) khud hai  ,, ya actully hai withLoading(User)


    // home m use kiya hai Component ma dekh liya ,, or abhi samja n aya ti chatgpt m pin m last m mil jaya ga 
  }
)}

