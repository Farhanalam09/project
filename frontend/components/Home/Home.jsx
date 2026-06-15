import "./Home.css"

function Home({user}){

    return(
        <div>
            <h1>Home Page</h1>
            <h1>Welcome {user.userName}</h1>
        </div>
        
    )
}

export default Home;