## react-nodejs-ipo-parte2

# instalar / iniciar as imagens no docker
docker compose up --build

# simplemente correr 
docker compose up

# se ja estiver para fazer um restart da api
docker compose restart api

# terminar /* apagar o volume 
docker compose down -v

# terminar /* apagar  antes de fazer o build para novas atualizações
docker compose down 