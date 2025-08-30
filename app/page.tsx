"use client";

import { useEffect, useState } from "react";
import {
  AppBar,
  Box,
  Container,
  Typography,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Button,
  useScrollTrigger,
  Slide,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  Grid,
  Paper,
  alpha,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { styled } from "@mui/material/styles";

// Tema personalizado para casamento
const weddingTheme = createTheme({
  palette: {
    primary: {
      main: "#f8bbd0", // Rosa suave
      light: "#fce4ec",
      dark: "#f48fb1",
    },
    secondary: {
      main: "#a5d6a7", // Verde suave
      light: "#e8f5e9",
      dark: "#81c784",
    },
    background: {
      default: "#fffafb",
      paper: "#ffffff",
    },
  },
  typography: {
    fontFamily: "'Playfair Display', 'Georgia', serif",
    h1: {
      fontSize: "3.5rem",
      fontWeight: 700,
      color: "#795548",
    },
    h2: {
      fontSize: "2.5rem",
      fontWeight: 600,
      color: "#5d4037",
      marginBottom: "2rem",
    },
    body1: {
      fontSize: "1.1rem",
      lineHeight: 1.6,
    },
  },
});

// Componente para esconder o AppBar ao rolar
interface HideOnScrollProps {
  children: React.ReactElement;
}
function HideOnScroll(props: HideOnScrollProps) {
  const { children } = props;
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

// Styled components
const HeroSection = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  position: "relative",
  padding: theme.spacing(4),
  overflow: "hidden",
}));

const BackgroundImage = styled(Box)<{ src: string }>(({ theme, src }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 1,
  backgroundImage: `url(${src})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
}));

const GlassOverlay = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 2,
  backgroundColor: alpha("#fff", 0.7), // Camada de vidro fosco
  backdropFilter: "blur(8px) brightness(0.9)",
}));

const HeroContent = styled(Box)(({ theme }) => ({
  position: "relative",
  zIndex: 3,
  maxWidth: "800px",
}));

const Section = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 0),
}));

const AltSection = styled(Section)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
}));

const CountdownText = styled(Typography)(({ theme }) => ({
  fontSize: "2rem",
  fontWeight: "bold",
  color: theme.palette.primary.dark,
  marginTop: theme.spacing(2),
}));

const StyledForm = styled("form")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  maxWidth: "500px",
  margin: "0 auto",
}));

export default function WeddingPage() {
  const weddingDate = new Date("2026-06-05");
  const [daysLeft, setDaysLeft] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery(weddingTheme.breakpoints.down("md"));

  useEffect(() => {
    const today = new Date();
    const diffTime = weddingDate.getTime() - today.getTime();
    setDaysLeft(Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    { text: "Home", href: "#home" },
    { text: "Nossa História", href: "#story" },
    { text: "Fotos", href: "#photos" },
    { text: "Como Chegar", href: "#travel" },
    { text: "Confirme Presença", href: "#rsvp" },
  ];

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        Jordana & Robson
      </Typography>
      <List>
        {menuItems.map((item) => (
          <ListItem
            key={item.text}
            component="a"
            href={item.href}
            disablePadding
          >
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <ThemeProvider theme={weddingTheme}>
      <CssBaseline />

      {/* Navigation */}
      <HideOnScroll>
        <AppBar
          position="sticky"
          sx={{ bgcolor: "white", color: "text.primary" }}
        >
          <Toolbar>
            {isMobile ? (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
              >
                <MenuIcon />
              </IconButton>
            ) : (
              <Box
                sx={{
                  flexGrow: 1,
                  display: "flex",
                  justifyContent: "center",
                  gap: 3,
                }}
              >
                {menuItems.map((item) => (
                  <Button
                    key={item.text}
                    color="inherit"
                    href={item.href}
                    sx={{ textTransform: "none" }}
                  >
                    {item.text}
                  </Button>
                ))}
              </Box>
            )}
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
      >
        {drawer}
      </Drawer>

      <main>
        {/* Hero Section */}
        <HeroSection id="home">
          {/* Imagem de fundo */}
          <BackgroundImage src="/wedding-first-page.jpg" />

          {/* Overlay de glass effect */}
          <GlassOverlay />

          {/* Conteúdo do texto */}
          <HeroContent>
            <Container maxWidth="md">
              <Typography
                variant="h1"
                gutterBottom
                sx={{ fontFamily: "'Great Vibes', cursive", color: "black" }}
              >
                Jordana & Robson
              </Typography>

              <Typography variant="h6" sx={{ mt: 3 }}>
                05 de Junho de 2026
              </Typography>
            </Container>
          </HeroContent>
        </HeroSection>

        {/* O Casamento */}
        <Section id="home">
          <Container maxWidth="md">
            <Typography variant="h2" align="center">
              O Casamento
            </Typography>
            <Typography variant="body1" align="center" paragraph>
              Será um dia especial, cheio de amor, amizade e alegria. Queremos
              muito compartilhar esse momento com você.
            </Typography>
          </Container>
        </Section>

        {/* Nossa História */}
        <AltSection id="story">
          <Container maxWidth="md">
            <Typography variant="h2" align="center">
              Nossa História
            </Typography>
            <Typography variant="body1" align="center">
              Jordana e Robson se conheceram há muitos anos, e desde então a
              vida foi cheia de momentos inesquecíveis. Agora chegou o momento
              de unir oficialmente suas vidas.
            </Typography>
          </Container>
        </AltSection>

        {/* Fotos */}
        <Section id="photos">
          <Container maxWidth="md">
            <Typography variant="h2" align="center">
              Fotos
            </Typography>
            <Typography variant="body1" align="center">
              Em breve vamos compartilhar aqui alguns dos nossos melhores
              momentos.
            </Typography>
            <Grid container spacing={2} sx={{ mt: 2 }}>
              {/* Placeholder para fotos */}
              {[1, 2, 3].map((item) => (
                <Grid item xs={12} md={4} key={item}>
                  <Paper
                    sx={{
                      height: 200,
                      bgcolor: "grey.100",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Typography color="text.secondary">Foto {item}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Section>

        {/* Como Chegar */}
        <AltSection id="travel">
          <Container maxWidth="md">
            <Typography variant="h2" align="center">
              Como Chegar
            </Typography>
            <Box
              sx={{
                width: "80vw",
                maxWidth: "100%",
                mx: "auto",
                display: "flex",
                justifyContent: "center",
                mt: 3,
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d18210.785829501117!2d-48.971529637957204!3d-15.853540365119528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935c6bf7ce026fd3%3A0xb6f6b3e0a2fafbd1!2sPiren%C3%B3polis%2C%20State%20of%20Goi%C3%A1s%2C%2072980-000!5e1!3m2!1sen!2sbr!4v1756592157294!5m2!1sen!2sbr"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Box>
          </Container>
        </AltSection>

        {/* RSVP */}
        <Section id="rsvp">
          <Container maxWidth="sm">
            <Typography variant="h2" align="center">
              Confirme sua Presença
            </Typography>
            <Card>
              <CardContent>
                <StyledForm>
                  <TextField
                    label="Seu nome"
                    variant="outlined"
                    required
                    fullWidth
                  />
                  <TextField
                    label="Seu email"
                    type="email"
                    variant="outlined"
                    required
                    fullWidth
                  />
                  <TextField
                    select
                    label="Você vai comparecer?"
                    defaultValue=""
                    required
                    fullWidth
                  >
                    <MenuItem value="">Selecione uma opção</MenuItem>
                    <MenuItem value="sim">Sim, com prazer!</MenuItem>
                    <MenuItem value="nao">Infelizmente não poderei</MenuItem>
                  </TextField>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    sx={{ mt: 2 }}
                  >
                    Enviar Confirmação
                  </Button>
                </StyledForm>
              </CardContent>
            </Card>
          </Container>
        </Section>

        {/* Footer */}
        <Box
          component="footer"
          sx={{ py: 4, bgcolor: "primary.light", textAlign: "center" }}
        >
          <Container>
            <Typography variant="body2">
              Com carinho, Jordana & Robson · 2026
            </Typography>
          </Container>
        </Box>
      </main>
    </ThemeProvider>
  );
}
