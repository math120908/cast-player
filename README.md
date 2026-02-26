# cast-player

Play [asciinema](https://asciinema.org/) `.cast` recordings in a browser.

## Install

```bash
npm install -g cast-player
```

## Usage

```bash
# Play a single .cast file
cast-player -i recording.cast

# Play all .cast files in a directory
cast-player -i ./recordings/

# Use a custom port
cast-player -i recording.cast -p 8080
```

## Options

| Option | Description |
|--------|-------------|
| `-i, --input <path>` | Path to a `.cast` file or directory containing `.cast` files (required) |
| `-p, --port <number>` | Port to listen on (default: `3000`) |

## License

MIT
