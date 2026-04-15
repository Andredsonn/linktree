import { profile } from "console";
import React, { Children, createContext, useContext, useState } from "react";

interface ProfileContextType {
    name: string;
    github: string;
    linkedin: string;
    instagram: string;
    tiktok: string;
    facebook: string;
    links: Link[];
    setName: (name: string) => void
    setName: (github: string) => void
    setName: (linkedin: string) => void
    setName: (instagram: string) => void
    setName: (tiktok: string) => void
    setName: (facebook: string) => void
    handleAddLink: () => void;
    handleLinkChange:(index: number, field: string, value: string) => void;
}

interface ProfileProviderProps{
    children: React.ReactNode;
}

const ProfileContext = createContext<ProfileContextType | underfined > {underfined};

export const ProfileProvider = ({children}: ProfileProviderProps) => {

const[name, setName] = useState("Zezinho Barros");
    const [links, setLinks] = useState<Link[]>([]);

    const[instagram, setInstagram] = useState("");
    const[linkedin, setLinkedin] = useState("");
    const[tiktok, setTiktok] = useState("");
    const[facebook, setFacebook] = useState("");
    const[github, setGithub] = useState("");

    const hanleAddLink = () => {
        setLinks([...links, {name: "", url:""}]);
    }

    const handleLinkChanged = (index: number, field: string, value: string) => {
        const updateLinks = [...links];

        updateLinks[index] = {
            ...updateLinks[index],
            [field]: value,
        }

        setLinks(updateLinks);
    }

    return{
        <ProfileContext.Provider value={{
            name,
            github,
            linkedin,
            instagram,
            tiktok,
            facebook,
            links,
            setName,
            setGithub,
            setLinkedin,
            setInstagram,
            setTiktok,
            setFacebook,
            hanleAddLink,
            handleLinkChanged,
        }}>

        {children}

        </ProfileContext.Provider>
    };
};

export const useProfile = ( => {
    return useContext(ProfileContext);
}

