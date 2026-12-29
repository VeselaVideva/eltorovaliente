import { Health } from "../../components/Health/Health";
import { HeroSlider } from "../../components/Hero/HeroSlider";
import { Amstaff } from "../../components/Layout/Amstaff";
import { SectionDivider } from "../../components/Layout/utils/SectionDivider";
import { Titles } from "../../components/Titles/Titles";

export default function HomePage() {
    return (
        <>
            <Amstaff/>
            <HeroSlider/>
            <SectionDivider/>
            <Health/>
            <SectionDivider/>
            <Titles/>
        </>
    );
}