const escapeHtml = (value) => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
export const isValidOptionalEmail = (email = '') => !email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const buildReceptionWelcomeEmail = (name, city, downloadUrl = '') => {
    const cityName = city.charAt(0).toUpperCase() + city.slice(1);
    const appText = downloadUrl ? ` Baixe o aplicativo: ${downloadUrl}` : '';
    return {
        subject: `Boas-vindas à Câmara Municipal de ${cityName}`,
        text: `Olá, ${name}! Seja bem-vindo(a) à Câmara Municipal de ${cityName}. Seu atendimento presencial foi registrado. Acompanhe as informações oficiais e os serviços da Câmara pelos canais institucionais.${appText}`,
        html: `<div style="font-family:Arial,sans-serif;color:#10233f;line-height:1.6;max-width:600px;margin:auto;padding:24px">
            <h2>Boas-vindas à Câmara Municipal de ${escapeHtml(cityName)}!</h2>
            <p>Olá, ${escapeHtml(name)}!</p>
            <p>Seu atendimento presencial foi registrado. É um prazer receber você.</p>
            ${downloadUrl ? `<p>Baixe o aplicativo da Câmara: <a href="${escapeHtml(downloadUrl)}">${escapeHtml(downloadUrl)}</a></p>` : ''}
            <p>Conte com a gente!<br><strong>Câmara Municipal de ${escapeHtml(cityName)}</strong></p>
        </div>`,
    };
};
