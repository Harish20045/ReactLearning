import './index.css'

function index(){
    
    function handleSubmit(){
        alert("Done Boss!!")
    }


    return(
        <div className='html'>
            <form className='form'>
                <h1>Registeration Form</h1>
                <input placeholder="Enter your Email"/>
                <input type="password" placeholder="Enter Your Password"/>
                <button onClick={handleSubmit}>Submit</button>
            </form>
        </div>
    )
}
export default index