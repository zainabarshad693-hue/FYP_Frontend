
import { useEffect, useState } from "react"
import "./index.css"
import { PokemonCards } from "./pokemonCards"
export const Pokemon=()=>{
    const API="https://pokeapi.co/api/v2/pokemon?limit=24"
    // const[apiData,setapiData]=useState(null)
    const[loading,setLoading]=useState(true)
    const[error,setError]=useState(null)
    const [Pokemon,setPokemon]=useState([])
    const[search,setSearch]=useState("")

    useEffect(()=>{
        fetchPokemon()
    
    },[])


    //search functionality
    const searchData=Pokemon.filter((curPokemon)=>curPokemon.name.toLowerCase().includes(search.toLowerCase()))


    const fetchPokemon= async () => {
        try{
            const response= await fetch(API)
            const data=await response.json()
            console.log(data)
            const detailedPokemonData=data.results.map(async(curElem)=>{
                // console.log(curElem.url);
                const res=await fetch(curElem.url)
                const data=await res.json();
                // console.log(data)
                return data;
            })
// console.log(detailedPokemonData)
const detailedResponses=await Promise.all(detailedPokemonData)
console.log(detailedResponses)
setPokemon(detailedResponses)
setLoading(false)
   }
        catch(error)
        {
            console.log(error)
            setLoading(false)
            setError(error)

        }
        
    }


    if(loading){
        return(
            <>
            <div>
                <h1>Loading...</h1>
            </div>
            </>
        )
    }
    if(error){
        return(
            <>
            <div>
                <h1>Error: {error.message}</h1>
            </div>
            </>
        )

    }
    return(
        <>
        <section className="container">
            <header>
                <h1>Let's catch Pokemone</h1>
            </header>
            <div className="pokemon-search">
                <input 
                type="text"
                placeholder="Search Pokemon" 
                name="search" 
                value={search} 
                onChange={(e)=>setSearch(e.target.value)}
                />
            </div>
            <div>
                <ul className="cards">
                    {
                        // Pokemon.map((curElem)=>{
                         searchData.map((curElem)=>{

                            return <PokemonCards key={curElem.id} PokemonData={curElem}/>
                            // <li key={curElem.id}>{curElem.name}</li>
                        })
                    }
                </ul>
            </div>
        </section>
        </>
    )
}