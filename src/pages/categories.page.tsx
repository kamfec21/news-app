import { useMemo, useState } from "react";
import {
    Alert,
    Box, Button,
    CircularProgress,
    Container,
    FormControl,
    Grid,
    InputLabel,
    MenuItem,
    Select,
    type SelectChangeEvent,
    Typography,
} from "@mui/material";
import NewsCard from "../components/newsCard.component";
import { useGetTopNews } from "../api/useGetTopNews";
import {useLanguage} from "../context/language.context.tsx";

type Category =
    | "general"
    | "world"
    | "nation"
    | "business"
    | "technology"
    | "entertainment"
    | "sports"
    | "science"
    | "health";

export default function CategoriesPage() {
    const apiKey = import.meta.env.VITE_GNEWS_API_KEY as string;
    const {language} = useLanguage();

    const [category, setCategory] = useState<Category>("technology")
    
    

    const params = useMemo(
        () => ({
            apiKey,
            category,
            lang: language,
        }),
        [apiKey, category, language]
    );

    const { data, loading, error, refetch } = useGetTopNews(params);

    const handleChange = (e: SelectChangeEvent) => {
        setCategory(e.target.value as Category);
    };

    return (
        <Container maxWidth="lg" sx={{ py: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3, flexWrap: "wrap" }}>
                <Typography variant="h5" component="h1">
                    Kategorien
                </Typography>
                <FormControl size="small" sx={{ minWidth: 220 }}>
                    <InputLabel id="category-label">Kategorie</InputLabel>
                    <Select<Category>
                        labelId="category-label"
                        id="category"
                        value={category}
                        label="Kategorie"
                        onChange={handleChange}
                    >
                        <MenuItem value="general">General</MenuItem>
                        <MenuItem value="world">World</MenuItem>
                        <MenuItem value="nation">Nation</MenuItem>
                        <MenuItem value="business">Business</MenuItem>
                        <MenuItem value="technology">Technology</MenuItem>
                        <MenuItem value="entertainment">Entertainment</MenuItem>
                        <MenuItem value="sports">Sports</MenuItem>
                        <MenuItem value="science">Science</MenuItem>
                        <MenuItem value="health">Health</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            {loading && (
                <Box sx={{ display: "flex", justifyContent: "center", my: 6 }}>
                    <CircularProgress />
                </Box>
            )}

            {error && (
                <Box sx={{ my: 2 }}>
                    <Alert severity="error">{error}</Alert>
                </Box>
            )}

            {!loading && !error && (data?.length ?? 0) === 0 && (
                <Typography variant="body1" sx={{ my: 2 }}>
                    Keine Artikel gefunden.
                </Typography>
            )}

            <Grid container spacing={2}>
                {data?.map((a) => (
                    <Grid key={a.url} size={{ xs: 12, sm: 6, md: 4 }}>
                        <NewsCard article={a}/>
                    </Grid>
                ))}
            </Grid>

            <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
                <Button variant="outlined" onClick={() => void refetch()}>
                  Neu laden
                </Button>
            </Box>
        </Container>
    );
}