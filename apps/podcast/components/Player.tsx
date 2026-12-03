"use client"

import {useRef, useState} from "react";
import {useCurrentTime} from  "../hooks/useCurrentTime"
import {useDuration} from  "../hooks/useDuration"
import {formatTime} from "../lib/formatTime";
import {toPercent} from "../lib/toPercent";
import {vttText} from "../lib/vtt";
import {RegionList} from "./RegionList"
import type {Episode} from "../lib/episode"

import styles from "./Player.module.css"

type PlayerProps = {
    episode:Episode;
    mediaUrl:string;
};

export function Player({mediaUrl, episode}:PlayerProps){
    const videoRef = useRef<HTMLVideoElement>(null);
    const time = useCurrentTime(videoRef);
    const duration = useDuration(videoRef);
    const progressPercent = toPercent(time, duration);
    const [captionURL, setCaptionURL] = useState<string|null>(null);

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
                    console.error("Play failed:", err);            // interrupted or blocked playback lands here
                });
    }

    return ( 
        <div className={styles.videoBlock}>
            <video ref={videoRef} src={mediaUrl} controls width={640} >
            {captionURL && <track kind="captions" src={captionURL} srcLang="en" label="English" default/>}
            </video>
            <div className={styles.mediaTrackContainer}>
                <div className={styles.mediaTrack}>
                    {duration > 0 && episode.requiredRegions.map((region) => {

                
                const regionStart = toPercent(region.start,duration);
                const regionWidth = toPercent( (region.end - region.start),duration);
                

                return (
                    <div key={region.id} className={`${styles.mandatoryRegion} ${styles.mediaTrackAttribute}`} style={{left:`${regionStart}%`, width:`${regionWidth}%`}}></div>
                );
            })}
                   {duration > 0 && (
                     <div className={`${styles.mediaTrackProgress} ${styles.mediaTrackAttribute}`} style={{width:`${progressPercent}%`}}></div>
                   )}
                </div>
            </div>
              {captionURL && <a href={captionURL} download="transcript.vtt">Download Transcript</a>}
            <p>Time: {formatTime(time)}</p>
            <p>Total Duration: {formatTime(duration)}</p>
            <RegionList regions={episode.requiredRegions} time={time} onSeek={handleSeek}/>
            <button onClick={handleGenerate}>Generate transcript</button>
            
            
        </div>
    );
}
