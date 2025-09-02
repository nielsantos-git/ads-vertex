# Assets - Logos das Marcas

Esta pasta contém os logos das marcas para a seção "Produtos e Parceiros" e o header da página.

## Arquivos necessários:

### Header
- `vertex-logo.png` - Logo principal da Vertex para o header (modo claro)
- `vertex-logo-branco.png` - Logo branca da Vertex para o header (modo escuro)

### Especificações
- `meta-logo.svg` - Logo da Meta para especificações (modo claro)
- `meta-logo-branco.svg` - Logo da Meta para especificações (modo escuro)
- `logo-google-ads.png` - Logo do Google Ads para especificações (modo claro)
- `logo-google-ads-branco.png` - Logo do Google Ads para especificações (modo escuro)

### Produtos e Parceiros
- `claro-logo.png` - Logo da Claro
- `tim-logo.png` - Logo da TIM  
- `uber-logo.png` - Logo da Uber
- `nio-logo.png` - Logo da Nio
- `fla-chip-logo.png` - Logo do Fla Chip

## Especificações recomendadas:

- **Formato**: PNG com fundo transparente
- **Tamanho**: 96x96px ou 128x128px (será redimensionado para 48x48px)
- **Qualidade**: Alta resolução para melhor renderização
- **Estilo**: Preferencialmente em preto ou cores originais da marca

## Como adicionar novas marcas:

1. Adicione a imagem na pasta `assets/`
2. Atualize o HTML em `index.html`
3. O CSS aplicará automaticamente o filtro para tema escuro

## Filtros aplicados:

- **Tema escuro**: `brightness(0) invert(1)` (converte para branco)
- **Tema claro**: Sem filtro (cores originais) 