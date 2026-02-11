import './App.css'
import {NavBar} from './components';
import { ChallengeOne, ChallengeThree, ChallengeTwo } from './pagePublic'
import { useState } from 'react'

function App() {
    
    const CHALLENGERS = [
        { name: "Challenge One", component: <ChallengeOne /> },
        { name: "Challenge Two", component: <ChallengeTwo /> },
        { name: "Challenge three", component: <ChallengeThree />},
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
