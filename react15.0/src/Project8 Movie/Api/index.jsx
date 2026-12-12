import axios from 'axios'


const BaseUrl = "https://api.themoviedb.org/3/"
const api_key = "1d01acef521ab1cac44195b938ab086b"

export async function fetchPopularMovies(page){
    const response = await axios.get(`${BaseUrl}movie/popular`,{
        params:{
            api_key:`${api_key}`,
            page:page
        }
    })
    return response.data
}

export async function fetchTrendingMovies(page){
    const response = await axios.get(`${BaseUrl}trending/movie/week`,{
        params:{
            api_key:`${api_key}`,
            page:page
        }
    })
    return response.data
}


export async function fetchPopularTv(page){
    const response = await axios.get(`${BaseUrl}tv/popular`,{
        params:{
            api_key:`${api_key}`,
            page:page
        }
    })
    return response.data
}

export async function fetchSearchMovies(search){
    const response = await axios.get(`${BaseUrl}search/movie`,{
        params:{
            api_key:`${api_key}`,
            query:search
        }
    })
    return response.data
}

export async function fetchMovieDeatils(id){
    const response = await axios.get(`${BaseUrl}movie/${id}`,{
        params:{
            api_key:`${api_key}`,
        }
    })
    return response.data
}


export async function fetchMovieTrailer(id){
    const response = await axios.get(`${BaseUrl}movie/${id}/videos`,{
        params:{
            api_key:`${api_key}`,
        }
    })
    return response.data
}

export async function fetchMovieCast(id){
    const response = await axios.get(`${BaseUrl}movie/${id}/credits`,{
        params:{
            api_key:`${api_key}`,
        }
    })
    return response.data
}