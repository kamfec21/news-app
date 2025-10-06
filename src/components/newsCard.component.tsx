import React from "react";
import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Link as MuiLink,
  Stack,
  Typography,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

export type NewsArticle = {
  title: string;
  description: string | null;
  content: string | null;
  url: string;
  image: string | null;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop";

type Props = {
  article: NewsArticle;
};

const NewsCard: React.FC<Props> = ({ article }) => {
  const img = article.image || FALLBACK_IMAGE;

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <CardMedia
        component="img"
        height="180"
        image={img}
        alt={article.title}
        sx={{ objectFit: "cover" }}
        loading="lazy"
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack spacing={1}>
          <Typography variant="overline" color="text.secondary">
            {new Date(article.publishedAt).toLocaleString()} • {article.source.name}
          </Typography>
          <Typography variant="h6" fontWeight={700} gutterBottom>
            {article.title}
          </Typography>
          {article.description && (
            <Typography variant="body2" color="text.secondary">
              {article.description}
            </Typography>
          )}
        </Stack>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
        <MuiLink
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          underline="none"
          sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
        >
          Artikel öffnen <OpenInNewIcon fontSize="small" />
        </MuiLink>
      </CardActions>
    </Card>
  );
};

export default NewsCard;