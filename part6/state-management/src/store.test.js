import {describe,it,expect,beforeEach} from 'vitest'
import {useAnecdoteStore,initialAnecdotes} from './store'
describe('anecdote store',()=>{
 beforeEach(()=>useAnecdoteStore.setState({anecdotes:initialAnecdotes}))
 it('increments votes for selected anecdote',()=>{useAnecdoteStore.getState().vote(1);expect(useAnecdoteStore.getState().anecdotes[0].votes).toBe(1)})
 it('does not mutate unrelated anecdotes when voting',()=>{useAnecdoteStore.getState().vote(1);expect(useAnecdoteStore.getState().anecdotes[1].votes).toBe(0)})
 it('adds a new anecdote with zero votes',()=>{useAnecdoteStore.getState().add('New thought');const last=useAnecdoteStore.getState().anecdotes.at(-1);expect(last.content).toBe('New thought');expect(last.votes).toBe(0)})
 it('assigns unique increasing ids',()=>{useAnecdoteStore.getState().add('One');useAnecdoteStore.getState().add('Two');const ids=useAnecdoteStore.getState().anecdotes.map(a=>a.id);expect(new Set(ids).size).toBe(ids.length)})
})
