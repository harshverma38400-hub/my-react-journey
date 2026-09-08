import { usetheme } from "../context/Themecontext"

function Navbar() {

    const {theme,toggleTheme} = usetheme()
    return(
<div>
    <button onClick={toggleTheme}>
        submit {theme ==="light"?"dark":"light"} to
    </button>
</div>
        
    )
    
}
export default Navbar