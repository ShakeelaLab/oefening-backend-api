import {useEffect, useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import React from "react";

function App() {
    const [getpost, setGetpost] = React.useState([]);

    async function fetchBlogposts() {
        try {
            const response = await axios.get('https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts', {
                headers: {
                    'novi-education-project-id': 'fc3b1d4e-24cf-4767-8ccb-fce51b54f7f8',
                },
            });
            setGetpost(response.data);
            console.log(response);
        } catch (error) {
            console.error(error);
        }
    }

    async function fetchAllBlogposts() {
        try {
            const response = await axios.get('https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/6', {
                headers: {
                    'novi-education-project-id': 'fc3b1d4e-24cf-4767-8ccb-fce51b54f7f8',
                },
            });
            console.log("Post 6:", response.data);
        } catch (error) {
            console.error(error);
        }
    }

    async function newBlogPost() {
        try {
            const response = await axios.post('https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts', {
                "title": "boek2",
                "subtitle": "...",
                "content": "iets",
                "created": "2025-09-21T09:30:00Z",
                "author": "...",
                "readTime": 1,
                "comments": 0,
                "shares": 0
            }, {headers: {'novi-education-project-id': 'fc3b1d4e-24cf-4767-8ccb-fce51b54f7f8',}});

            console.log(response);
            console.log('Nieuwe post is gelukt')
        } catch (error) {
            console.error(error);
            console.log('Er is iets misgegaan, probeer het nog eens');
        }
    }


    console.log('Alles wat in function App() staat wordt uitgevoerd...')

    // useEffect(() => {
    //     void fetchBlogposts();
    //     console.log('Het mounting effect is afgevuurd!
    // 👶') },[])

    return (
        <>
            <button onClick={fetchBlogposts}>Haal alle posts
                op
            </button>
            {fetchBlogposts && getpost.map(post => (
                <div key={post.id}><p>ID: {post.id}</p>
                    <p>Titel: {post.title}</p>
                    <p>Tekst: {post.content}</p> <p>Aantal
                        reacties: {post.comments}</p>
                    <p>Auteur: {post.author}</p>
                </div>))}

            <button onClick={fetchAllBlogposts}>Haal alleen
                id op
            </button>
            <button onClick={newBlogPost}>Maak nieuwe post
            </button>


        </>
    )
}

export default App
