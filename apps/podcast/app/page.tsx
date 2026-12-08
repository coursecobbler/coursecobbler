import {BASE_PATH} from "../lib/basePath";
import {Player} from "../components/Player";
import type {Episode,Interaction} from "../lib/episode";
import episodeData from "../data/cobbler.json";

const episode:Episode = episodeData;

export default async function PodcastHome(){
    const apiUrl = process.env.API_URL;
    const episodeId = process.env.EPISODE_ID;

    if (!apiUrl || !episodeId) throw new Error('API_URL or EPISODE_ID is not set');
    const res = await fetch(`${apiUrl}/episodes/${episodeId}/interactions`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const interactions: Interaction[] = await res.json();

    return(
        <main>
            <h1>{episode.title}</h1>
            <p>Turn your podcast into a full blown scorm course. Quizzes, completion, and all.</p>
            <Player interactions={interactions} episode={episode} mediaUrl={`${BASE_PATH}/${episode.mediaFile}`}/>
        </main>
    );
}
