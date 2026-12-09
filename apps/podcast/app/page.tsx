import {BASE_PATH} from "../lib/basePath";
import {Player} from "../components/Player";
import type {Episode,Interaction} from "../lib/episode";

export default async function PodcastHome(){
    const apiUrl = process.env.API_URL;
    const episodeId = process.env.EPISODE_ID;

    if (!apiUrl || !episodeId) throw new Error('API_URL or EPISODE_ID is not set');
    const interactionsRes = await fetch(`${apiUrl}/episodes/${episodeId}/interactions`);
    if (!interactionsRes.ok) throw new Error(`HTTP ${interactionsRes.status}`);
    const interactions: Interaction[] = await interactionsRes.json();

    // 1. fetch the episode from the API
    const episodeRes = await fetch(`${apiUrl}/episodes/${episodeId}`);
    // 2. check res.ok
    if (!episodeRes.ok) throw new Error(`HTTP ${episodeRes.status}`);
    // 3. parse it as Episode
    const episode: Episode = await episodeRes.json();
    // 4. remove the cobbler.json import

    return(
        <main>
            <h1>{episode.title}</h1>
            <p>Turn your podcast into a full blown scorm course. Quizzes, completion, and all.</p>
            <Player interactions={interactions} episode={episode} mediaUrl={`${BASE_PATH}/${episode.mediaFile}`}/>
        </main>
    );
}
