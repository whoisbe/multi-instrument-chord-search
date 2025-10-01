# 🎵 Multi-Instrument Chord Search

A comprehensive chord search application supporting both guitar and piano, built with Next.js and powered by Typesense for lightning-fast search.

![Multi-Instrument Chord Search](https://img.shields.io/badge/instruments-guitar%20%7C%20piano-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Typesense](https://img.shields.io/badge/Typesense-search-orange)

## ✨ Features

- 🎸 **Guitar Chords**: 552 comprehensive guitar chord variations with fret diagrams
- 🎹 **Piano Chords**: 272 piano chords with custom 2-octave keyboard visualization
- 🔍 **Real-time Search**: Instant search across both instruments powered by Typesense
- � **Complete Key Coverage**: All 12 chromatic keys including sharps and flats
- 🎼 **Rich Chord Types**: 16 piano types, 65 guitar types (major, minor, 7th, sus, extended, etc.)
- 🎛️ **Smart Filtering**: Instrument-specific filters (capo for guitar, hand position for piano)
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- ⚡ **Fast Performance**: Optimized search with minimal latency

## 🎯 Chord Coverage

### 🎹 Piano (272 chords, 16 types)
- **Basic**: major, minor, dim, 7, maj7, m7
- **Extended**: 6, 9, add9, m6, m9, maj9, dim7, aug
- **Suspended**: sus2, sus4
- **2-Octave Visualization**: C4-B5 range with fingering indicators

### 🎸 Guitar (552 chords, 65 types)
- **Complete collection** including inversions, slash chords, and advanced voicings
- **Multiple positions** for many chords
- **Capo support** and fret diagrams

## Data Structure

The application supports both guitar and piano chords with the following structure:

### Guitar Chords
- Fret positions and fingerings
- Barre chords and capo support
- MIDI note representations
- Multiple chord positions

### Piano Chords
- Hand positions (left, right, both)
- Key positions and fingerings
- Chord inversions
- MIDI note representations

## Development

### Prerequisites
- Node.js 18+ 
- Docker (for Typesense server)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd ReChord

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

### Start Typesense Server

```bash
npm run start:typesense
# or
docker compose up
```

### Index Chord Data

```bash
npm run index:typesense
```

### Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📊 Technical Architecture

### Frontend
- **Next.js 14** with App Router and TypeScript
- **React InstantSearch** for search UI components  
- **Custom Piano Component** built from scratch with SVG-like rendering
- **SCSS Modules** for component-scoped styling
- **Responsive Design** optimized for both desktop and mobile

### Backend & Search
- **Typesense** search engine for real-time search and faceting
- **Docker Compose** for easy local development setup
- **Multi-instrument schema** supporting both guitar and piano chord structures
- **Automated data indexing** with comprehensive error handling

### Data Pipeline
- **824 total chords** across both instruments
- **Automated transposition** for complete chromatic key coverage
- **Type-safe schema** with union types and type guards
- **Extensible architecture** for adding new instruments or chord types

## 🎼 Search Examples

Try searching for these chord types:

**Piano Chords:**
- `Cmaj9` - C major ninth
- `F#sus4` - F sharp suspended fourth  
- `Bbm6` - B flat minor sixth
- `Db7` - D flat dominant seventh

**Guitar Chords:**
- `C/E` - C major with E in bass
- `Am7b5` - A minor seventh flat five
- `F#dim7` - F sharp diminished seventh
- `G7sus4` - G dominant seven suspended fourth

## 🎨 Customization

The application supports extensive customization:

- **Piano Colors**: Modify CSS variables for key colors and pressed states
- **Search Filters**: Add new facets in the Typesense schema
- **Chord Types**: Extend the chord database with new voicings
- **Responsive Breakpoints**: Adjust layout for different screen sizes

## 🙏 Acknowledgments & Attribution

This project was **inspired by and builds upon** the excellent work from:

### 🎸 [Typesense Guitar Chords Search](https://github.com/typesense/showcase-guitar-chords-search-next-js)
**by [Typesense](https://github.com/typesense)**

The original repository provided:
- Next.js + Typesense architecture foundation
- Guitar chord search implementation
- React InstantSearch integration patterns
- Base guitar chord dataset and visualization

### 🎹 Major Enhancements Made
This multi-instrument version adds:
- **Custom piano support** with 2-octave keyboard visualization
- **Expanded chord database** from 552 to 824 total chords  
- **Multi-instrument architecture** with unified search experience
- **Complete chromatic coverage** including all sharps and flats
- **Advanced TypeScript types** with proper instrument discrimination
- **Enhanced responsive design** optimized for both instruments
- **Extended chord types** (sus, 9ths, 6ths, augmented, etc.)

### 🎵 Data Sources
- **Guitar chords**: Derived from [tombatossals/chords-db](https://github.com/tombatossals/chords-db)
- **Piano chords**: Generated using music theory with proper fingerings and voice leading

---

**Original concept** 🎸 **Enhanced for multi-instrument use** 🎹 **Built with ❤️ for musicians** 🎶

## License

This project is open source and available under the [MIT License](LICENSE).
