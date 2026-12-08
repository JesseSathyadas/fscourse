import {create} from 'zustand'
export const initialAnecdotes=[
 {id:1,content:'If it hurts, do it more often.',votes:0},
 {id:2,content:'Adding manpower to a late software project makes it later!',votes:0},
 {id:3,content:'The first 90 percent of the code accounts for the first 90 percent of the development time.',votes:0},
 {id:4,content:'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',votes:0},
 {id:5,content:'Premature optimization is the root of all evil.',votes:0},
]
export const useAnecdoteStore=create(set=>({
 anecdotes:initialAnecdotes,
 vote:id=>set(state=>({anecdotes:state.anecdotes.map(a=>a.id===id?{...a,votes:a.votes+1}:a)})),
 add:content=>set(state=>({anecdotes:state.anecdotes.concat({id:Math.max(0,...state.anecdotes.map(a=>a.id))+1,content,votes:0})})),
}))
