// Import the types you need
import type {RequiredRegion} from "../lib/episode"
import {formatTime} from "../lib/formatTime";
import styles from "./Player.module.css"

// Define the props type: regions, time, onSeek
type RegionListProps = {
    regions:RequiredRegion[];
    time:number;
    onSeek:(seconds:number)=>void;
};
// Export the function and take the props in
export function RegionList({regions, time, onSeek}:RegionListProps){




// Return the <ul>, moved over from Player
return(
<ul>
            {regions.map((region) => {

                const isActive = time >= region.start && time <= region.end;

                return (
                <li key={region.id} className={isActive ? styles.regionActive : styles.region}>
                    <button onClick={()=>onSeek(region.start)} type="button">{region.label}: {formatTime(region.start)}–{formatTime(region.end)}</button>
                </li>
                );
            })}
            </ul>
);
}
