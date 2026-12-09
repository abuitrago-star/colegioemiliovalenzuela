export const menuItems = [
  { label: "Admisiones", href: "/admisiones", to: "/admisiones", hash: "" },
  { label: "Conócenos", href: "/conocenos", to: "/conocenos", hash: "" },
  { label: "Plataformas", href: "/#plataformas", to: "/", hash: "plataformas" },
  { label: "Formación", href: "/#areas", to: "/", hash: "areas" },
] as const;

export const psePaymentUrl = "https://checkout.wompi.co/l/nEs7QN";

export const institutionalVideoUrl = "https://www.youtube.com/watch?v=rgDULvbeapA";

export const platformSubmenuItems = [
  { label: "Phidias", href: "https://emiliovalenzuela.phidias.co/" },
  { label: "CodePay", href: "https://emiliosnack.codepay.co/login" },
  { label: "UNO¡", href: "https://identity.santillanaconnect.com/login/?client_id=neds_client_unoi_colombia_pro&next=/connect/authorize%3Fresponse_type%3Dcode%26client_id%3Dneds_client_unoi_colombia_pro%26scope%3Dopenid%2Bprofile%2Bemail%2Brole%2Bexternal.info%2Bneds%252Ffull_access%26state%3D7rHvBMlFix-0EhKE4WhjmMR_zN42hID4r5nb7dCT7WI%253D%26redirect_uri%3Dhttps%253A%252F%252Fedi-unoi-co.stn-neds.com%252Fts%252Flogin%252Foauth2%252Fcode%252Funoico%26code_challenge_method%3DS256%26nonce%3D7MBoOqAlBNFiQ9kn3BbubMwxWXLIJz0wQpzspYO1eLw%26code_challenge%3DECjbQKZ-RgzvljDurc4ZvGOdVcYrFmbygLQBmPyrOTQ" },
  { label: "Moodle", href: "https://moodle.emiliovalenzuela.edu.co/login/index.php" },
  { label: "La culturethèque", href: "https://www.culturetheque.com/fr" },
  { label: "Griky", href: "https://app.myskillcamp.com/login" },
] as const;

export const formationSubmenuItems = [
  { label: "Preescolar", href: "/preescolar" },
  { label: "Primaria" },
  { label: "Bachillerato", href: "/bachillerato" },
] as const;