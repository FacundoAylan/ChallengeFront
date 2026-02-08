import './App.css'
import NavBar from './components/NavBar/NavBar'
import { ChallengeOne, ChallengeTwo } from './pagePublic'
import { useState } from 'react'

function App() {
    
    const CHALLENGERS = [
        { name: 'Challenge One', component: <ChallengeOne /> },
        { name: 'Challenge Two', component: <ChallengeTwo /> }
    ];

    const [selectedChallenge, setSelectedChallenge] = useState(CHALLENGERS[0]);

    return (
        <>
            <NavBar
                challengers={CHALLENGERS}
                onSelect={(name) => {
                    const found = CHALLENGERS.find(c => c.name === name);
                    if (found) setSelectedChallenge(found);
                }}
            />

            <div className="mt-8">
                {selectedChallenge.component}
            </div>
        </>
    );
}

export default App;
