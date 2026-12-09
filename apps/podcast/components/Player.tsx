"use client"

import {useRef, useState, useEffect} from "react"
import {useCurrentTime} from  "../hooks/useCurrentTime"
import {useDuration} from  "../hooks/useDuration"
import {formatTime} from "../lib/formatTime"
import {vttText} from "../lib/vtt"
import {RegionList} from "./RegionList"
import {MediaTrack} from "./MediaTrack"
import type {Episode, Interaction} from "../lib/episode"

import styles from "./Player.module.css"

type PlayerProps = {
    episode:Episode;
    mediaUrl:string;
    interactions:Interaction[];
};

export function Player({mediaUrl, episode, interactions}:PlayerProps){
    const videoRef = useRef<HTMLVideoElement>(null);
    const time = useCurrentTime(videoRef);
    const duration = useDuration(videoRef);
    const [captionURL, setCaptionURL] = useState<string|null>(null);
    const [answeredIds, setAnsweredIds] =  useState<string[]>([]);
    const dueInteraction = interactions.find(i=> time >= i.time && !answeredIds.includes(i.id));

     useEffect(()=>{
        if(!dueInteraction) return;
        const video = videoRef.current;
        if(!video) return;
        video.pause();
    }, [dueInteraction]);
    
    const handleGenerate = async () => {
            //    (wrapped in try/catch → console.error)
             try {
                        // 1. fetch the video from mediaUrl
                    const res = await fetch(mediaUrl); 
                        // 2. check res.ok (fetch doesn't throw on 404/500)
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);  
                        // 3. get the response as a Blob
                    const videoBlob = await res.blob();                 
                        // 4. create a FormData and append the blob under the field name "file"
                    const formData = new FormData();
                    const mediaName = episode.mediaFile;
                    formData.append("file", videoBlob, mediaName );

                            // 5. POST it to /podcast/api/transcribe  (fetch with method + body)
                        const uploadRes = await fetch("/podcast/api/transcribe", {
                            method: "POST",
                            body: formData,
                        });

                        if (!uploadRes.ok) throw new Error(`HTTP ${uploadRes.status}`);
                        const segments = await uploadRes.json();
                            
                        // 6. build VTT text
                        const vtt = vttText(segments);
                        // 7. wrap in a Blob, make a URL
                        const vttBlob = new Blob([vtt],{type:"text/vtt"});
                        const vttURL = URL.createObjectURL(vttBlob);

                        // 8. store it in state
                        setCaptionURL(vttURL);
                       
                        
                    
                    
                
                } catch (err) {
                    console.error("load failed:", err);            // network errors + your thrown error land here
                }
    }

    const handleSeek = (seconds: number) =>{
        const video = videoRef.current;
        if (!video) return;
        video.currentTime = seconds;
        video.play().catch((err)=>{
                    console.error("Play failed:", err);
                });
    }

    const handleAnswer = ()=>{
        // 1. no dueInteraction? stop
        if (!dueInteraction) return;
        // 2. add its id to answeredIds (new array, never push)
        setAnsweredIds([...answeredIds, dueInteraction.id]);
        // 3. grab the video (ref + guard)
        const video = videoRef.current;
        if (!video) return;
        // 4. play it, with a .catch
        video.play().catch((err)=>{
            console.error("Play failed:", err);
        });
    }

    // 5. pull options out of the due interaction's config
    const optionsArray = dueInteraction?.config.options;
    // 6. not an array? use an empty one
    const options = Array.isArray(optionsArray)? optionsArray:[];
    
    
    return ( 
        <div className={styles.videoBlock}>
            <video ref={videoRef} src={mediaUrl} controls width={640} >
            {captionURL && <track kind="captions" src={captionURL} srcLang="en" label="English" default/>}
            </video>
            <MediaTrack regions={episode.requiredRegions} duration={duration} time={time}/>
              {captionURL && <a href={captionURL} download="transcript.vtt">Download Transcript</a>}
              {dueInteraction &&  
                <div>
                    <p>{String(dueInteraction.config.question)}</p>
                    {options.map((option, index)=><button key={index} type="button" onClick={handleAnswer}>{String(option)}</button>)}
                </div>
              }
            
            <p>Time: {formatTime(time)}</p>
            <p>Total Duration: {formatTime(duration)}</p>
            <RegionList regions={episode.requiredRegions} time={time} onSeek={handleSeek}/>
            <button onClick={handleGenerate}>Generate transcript</button>
            
            
        </div>
    );
}
