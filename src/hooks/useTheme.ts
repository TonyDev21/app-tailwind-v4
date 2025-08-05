import { useEffect, useState } from "react";
import type { ITheme } from "../types/theme";

export const useTheme = (defaultTheme : ITheme) => {
    const [themeSelected, setThemeSelected] = useState<ITheme>(defaultTheme);

    useEffect(()=>{
        document.documentElement.setAttribute('data-theme', themeSelected.value);
    },[themeSelected]);

    return {themeSelected,setThemeSelected }
}