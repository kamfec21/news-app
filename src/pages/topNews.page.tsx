import {
    Box,
    Chip,
    CircularProgress,
    Container,
    Grid,
    IconButton,
    Stack,
    Typography,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import { useGetTopNews } from "../api/useGetTopNews.ts";
import {useLanguage} from "../context/language.context.tsx";
import NewsCard from "../components/newsCard.component.tsx";

export default function TopNewsPage() {
    const {language} = useLanguage();

    const { data, loading, error, refetch } = useGetTopNews({
        apiKey: import.meta.env.VITE_GNEWS_API_KEY as string,
        lang: language,
    });

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
                <Typography variant="h4" fontWeight={700}>
                    Top News
                </Typography>
                <IconButton aria-label="Aktualisieren" onClick={refetch} disabled={loading}>
                    <RefreshIcon />
                </IconButton>
            </Stack>

            {loading && (
                <Box display="flex" justifyContent="center" alignItems="center" sx={{ py: 8 }}>
                    <CircularProgress />
                </Box>
            )}

            {!loading && error && (
                <Box
                    role="alert"
                    sx={{
                        borderRadius: 2,
                        p: 3,
                        bgcolor: "error",
                        color: "error",
                        mb: 3,
                    }}
                >
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Typography variant="body1">Fehler: {error}</Typography>
                        <Chip label="Erneut versuchen" onClick={refetch} color="default" variant="outlined" />
                    </Stack>
                </Box>
            )}

            {!loading && !error && (
                <Grid container spacing={3}>
                    {(data ?? []).map((a) => {
                        return (
                            <Grid key={a.url} size={{ xs: 12, sm: 6, md: 4 }}>
                                <NewsCard article={a}/>
                            </Grid>
                        );
                    })}
                </Grid>
            )}

            {!loading && !error && (data?.length ?? 0) === 0 && (
                <Box textAlign="center" sx={{ py: 8, color: "text.secondary" }}>
                    <Typography variant="h6">Keine Artikel gefunden.</Typography>
                </Box>
            )}
        </Container>
    );
}