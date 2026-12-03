import type {RequiredRegion} from "../lib/episode"
import {toPercent} from "../lib/toPercent";

import styles from "./Player.module.css"

type MediaTrackProps = {
    regions:RequiredRegion[];
    duration:number;
    time:number;
}

export function MediaTrack({regions,duration,time}:MediaTrackProps){
    const progressPercent = toPercent(time, duration);
    
    return(
            <div className={styles.mediaTrackContainer}>
                <div className={styles.mediaTrack}>
                    {duration > 0 && regions.map((region) => {

                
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
    );
}
