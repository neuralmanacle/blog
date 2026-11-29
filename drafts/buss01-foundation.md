# Buss — Step 01: Establishing the Foundation of an Automotive Audio Middleware Platform

*Exploring modern C++, digital audio representation, memory management and systems engineering from first principles.*

## 1. Introduction

Most of my previous work in audio software engineering has revolved around sound generation, manipulation and digital signal processing. With Buss, I want to explore a different layer of audio technology: the infrastructure responsible for managing, processing and delivering audio across an entire system.

Consider the audio environment inside a modern vehicle. Music playback, navigation instructions, telephone calls, parking alerts and system notifications may all originate from independent applications.

Somewhere between these applications and the physical speakers, a software system must coordinate their behaviour.

This introduces several engineering challenges:

- How are independent audio streams represented and managed?
- How does navigation temporarily take priority over music?
- How are audio signals routed to different cabin zones?
- How does the system maintain predictable processing latency?
- How does software communicate with platform-specific audio hardware?
- How are memory and computational resources managed in an embedded environment?

Buss is an independent C++20 project through which I intend to explore these questions.

The objective is not to immediately build a production-ready automotive audio platform, but to understand the individual engineering principles that make such a platform possible.

## 2. The intended architecture

The long-term architecture of Buss consists of several interconnected layers.

```flowchart
Applications / Audio Sources
-->
Client SDK / API
-->
Audio Service
-->
Audio Policy & Routing
-->
Real-Time Audio Engine
-->
DSP Pipeline
-->
Hardware Abstraction Layer
-->
Audio Hardware
```

Each layer has a distinct responsibility.

| Layer | Responsibility |
|---|---|
| Client SDK | Application-facing interfaces |
| Audio Service | Stream lifecycle and communication |
| Audio Policy | Audio focus, priority and routing decisions |
| Audio Engine | Time-sensitive audio processing |
| DSP Pipeline | Signal manipulation and processing |
| Hardware Abstraction | Platform-independent device interfaces |
| Audio Hardware | Physical audio input and output |

These layers represent the intended architecture rather than currently implemented capabilities.

Before introducing audio routing, DSP algorithms or hardware integration, Buss needs a reliable foundation upon which these components can operate.

## 3. Scope of Step 01

The first development phase focuses on establishing the fundamental infrastructure of the project.

```tree
Buss CLI
└── Buss::Core
    ├── AudioTypes
    ├── AudioFormat
    ├── AudioBuffer
    └── Version

Engineering Infrastructure
├── CMake
├── GoogleTest
├── Sanitizers
└── GitHub Actions
```

The foundation is deliberately independent of external audio frameworks and platform-specific audio APIs.

The intention is to understand how these abstractions work internally before relying on higher-level frameworks.

## 4. Establishing a modular C++ project

Buss is organized as a modular C++20 project using CMake.

```tree
buss/
├── apps/
│   └── buss-cli/
├── modules/
│   └── core/
│       ├── include/buss/core/
│       │   ├── AudioTypes.hpp
│       │   ├── AudioFormat.hpp
│       │   ├── AudioBuffer.hpp
│       │   └── Version.hpp
│       └── src/
│           ├── AudioBuffer.cpp
│           └── Version.cpp
├── tests/
├── docs/
├── .github/workflows/
├── CMakeLists.txt
├── CMakePresets.json
├── CHANGELOG.md
└── README.md
```

The core module is compiled as a static library. Applications and tests consume this library through a common interface.

This separation allows the underlying audio infrastructure to evolve independently of the applications using it.

It also establishes a structure in which future DSP, engine, routing and platform modules can be introduced without placing all functionality inside a single executable.

## 5. Representing digital audio

Sound is a continuous physical phenomenon involving variations in pressure over time.

A digital audio system represents this continuous signal through discrete numerical measurements.

These measurements are obtained through sampling and quantization.

Sampling determines when measurements are taken, while quantization determines how their amplitudes are represented numerically.

Three concepts are particularly important when designing audio software.

### Samples

A sample represents the numerical amplitude of one audio channel at a particular instant.

For a normalized floating-point representation, the nominal amplitude range is typically between -1.0 and +1.0.

```cpp
float sample = 0.5f;
```

Floating-point processing can also represent values outside this nominal range. Such values may arise during mixing or signal processing and must be handled appropriately before conversion to a limited-range output format.

### Channels

A channel represents an independent audio signal.

Common configurations include:

| Configuration | Channels |
|---|---:|
| Mono | 1 |
| Stereo | 2 |
| 5.1 surround | 6 |
| 7.1 surround | 8 |

Automotive systems can contain more complex speaker arrangements, making multichannel audio representation particularly relevant.

A channel count alone, however, does not describe speaker positions or channel assignments. Explicit channel layouts will eventually be necessary.

### Frames

A frame contains one sample from every channel at a particular instant.

For stereo audio:

$$
\begin{aligned}
\text{Frame }0 &= [L_0, R_0]\\
\text{Frame }1 &= [L_1, R_1]\\
\text{Frame }2 &= [L_2, R_2]
\end{aligned}
$$

The relationship is:

$$
\text{Total samples} = \text{Frames} \times \text{Channels}
$$

A stereo stream operating at 48 kHz contains 48,000 frames and 96,000 individual samples per second.

Distinguishing samples from frames is essential because confusing these quantities can introduce incorrect memory allocation, indexing and timing calculations.

## 6. Defining fundamental audio types

The first core abstraction in Buss is `AudioTypes.hpp`.

```cpp
#pragma once

#include <cstdint>
#include <cstddef>
#include <limits>

namespace buss::core
{
    using Sample = float;
    using SampleRate = std::uint32_t;
    using ChannelCount = std::uint32_t;
    using FrameCount = std::size_t;

    static_assert(sizeof(Sample) == 4);
    static_assert(
        std::numeric_limits<Sample>::is_iec559);

    inline constexpr SampleRate
        kDefaultSampleRate = 48000;

    inline constexpr ChannelCount
        kDefaultChannelCount = 2;
}
```

Although these declarations are relatively simple, they establish a common vocabulary across the audio infrastructure.

### Type aliases

C++ type aliases allow existing primitive types to communicate domain-specific meaning.

```cpp
using SampleRate = std::uint32_t;
```

Instead of representing a sample rate as an arbitrary unsigned integer, the alias makes its intended purpose explicit.

These aliases improve readability but do not introduce distinct types. The compiler still treats `SampleRate` and `ChannelCount` as their underlying integer type.

Stronger type safety may become useful as the project grows.

### Fixed-width integers

`std::uint32_t` provides an unsigned integer with exactly 32 bits on platforms where the type is available.

Predictable integer widths are particularly useful when working with binary formats, embedded systems and communication interfaces.

### Why floating-point audio?

Buss uses 32-bit floating-point samples internally.

Floating-point representations are convenient for DSP operations such as:

- Gain adjustment
- Mixing
- Filtering
- Interpolation
- Modulation
- Signal accumulation

They also provide processing headroom beyond the nominal normalized audio range.

However, floating-point arithmetic is not universally preferable. Fixed-point arithmetic remains relevant on certain embedded processors, depending on hardware capabilities, power consumption and performance requirements.

The initial Float32 representation is therefore a design decision rather than a universal requirement.

### Compile-time validation

The `static_assert` declarations verify assumptions about the internal sample representation during compilation.

If the target platform does not satisfy these assumptions, compilation fails instead of allowing incompatible behaviour to emerge later.

This is a small example of defensive systems programming.

### Default configuration

Buss defaults to stereo audio at 48 kHz.

A 48 kHz sample rate is common in multimedia and professional audio environments. The default is a convenient starting point, not a restriction on future configurations.

## 7. Designing the AudioFormat abstraction

An audio system needs more than numerical sample values. It also needs metadata describing how those values should be interpreted.

The `AudioFormat` structure introduces this representation.

```cpp
enum class SampleFormat
{
    Int16,
    Int24,
    Int32,
    Float32
};

struct AudioFormat
{
    SampleRate sampleRate = kDefaultSampleRate;
    ChannelCount channels = kDefaultChannelCount;
    SampleFormat sampleFormat =
        SampleFormat::Float32;

    [[nodiscard]]
    constexpr bool isValid() const noexcept
    {
        return sampleRate > 0
            && channels > 0
            && bytesPerSample() > 0;
    }

    [[nodiscard]]
    constexpr std::size_t
    bytesPerSample() const noexcept
    {
        switch (sampleFormat)
        {
            case SampleFormat::Int16:
                return 2;

            case SampleFormat::Int24:
                return 3;

            case SampleFormat::Int32:
                return 4;

            case SampleFormat::Float32:
                return 4;
        }

        return 0;
    }

    [[nodiscard]]
    constexpr std::uint64_t
    bytesPerFrame() const noexcept
    {
        return static_cast<std::uint64_t>(
            channels) * bytesPerSample();
    }
};
```

### PCM representations

Pulse Code Modulation, or PCM, represents sampled audio through numerical amplitude values.

Different PCM formats have different storage requirements and numerical properties.

| Format | Bits | Bytes per sample |
|---|---:|---:|
| Int16 | 16 | 2 |
| Int24 (packed) | 24 | 3 |
| Int32 | 32 | 4 |
| Float32 | 32 | 4 |

Signed integer PCM has a finite representable amplitude range.

Floating-point PCM uses a different numerical representation involving a sign, exponent and significand.

The `AudioFormat` abstraction can describe both integer and floating-point formats. The initial `AudioBuffer` implementation, however, supports only Float32 sample storage.

Integer PCM conversion will be introduced separately.

The Int24 representation here assumes packed three-byte storage. Some hardware interfaces instead store 24-bit samples inside 32-bit containers, which will require a more detailed format abstraction.

### Structural validation

The `isValid()` function checks whether the format contains:

- A positive sample rate
- A positive channel count
- A recognized sample representation

This is structural validation rather than hardware compatibility validation.

For example, a structurally valid sample rate may still be unsupported by a particular audio device.

Hardware capability negotiation belongs to a future platform abstraction layer.

### Compile-time evaluation

The format methods use `constexpr`, allowing their results to be evaluated at compile time when the supplied values are constant expressions.

```cpp
constexpr AudioFormat format{};

static_assert(format.isValid());
static_assert(format.bytesPerFrame() == 8);
```

This allows certain configuration assumptions to be verified before execution.

The `const` qualifier prevents these methods from modifying the format, while `noexcept` establishes that exceptions cannot escape them.

The `[[nodiscard]]` attribute encourages callers to use their returned results.

## 8. Calculating audio memory and bandwidth

Understanding audio memory requirements is essential for systems programming.

The memory occupied by one frame is:

$$
\text{Bytes per frame}
= \text{Channels} \times \text{Bytes per sample}
$$

The raw audio data rate is:

$$
\text{Bytes per second}
= \text{Sample rate} \times \text{Bytes per frame}
$$

For stereo Float32 audio at 48 kHz:

$$
\begin{aligned}
\text{Bytes per sample} &= 4\\
\text{Bytes per frame} &= 2 \times 4 = 8\\
\text{Bytes per second} &= 48{,}000 \times 8 = 384{,}000
\end{aligned}
$$

This corresponds to 384 KB/s of raw sample data, using decimal kilobytes.

The memory requirements increase with channel count and sample rate.

| Configuration | Raw data rate |
|---|---:|
| 48 kHz, Mono, Float32 | 192 KB/s |
| 48 kHz, Stereo, Float32 | 384 KB/s |
| 48 kHz, 6 channels, Float32 | 1.152 MB/s |
| 48 kHz, 8 channels, Float32 | 1.536 MB/s |
| 96 kHz, 8 channels, Float32 | 3.072 MB/s |

These figures describe raw sample storage rather than the total memory bandwidth consumed by an audio engine.

Actual processing may involve multiple buffers, intermediate results, memory copies and repeated passes through DSP algorithms.

As an automotive audio system grows to support multiple sources and output zones, these considerations become increasingly important.

## 9. Designing an audio buffer from scratch

An audio buffer is a region of memory containing audio samples.

Buffers provide a common data exchange mechanism between audio sources, processing components and output devices.

The initial Buss implementation uses `std::vector` to own contiguous sample memory.

```cpp
class AudioBuffer
{
public:
    AudioBuffer(
        AudioFormat format,
        FrameCount frames);

    [[nodiscard]]
    FrameCount frameCount() const noexcept;

    [[nodiscard]]
    ChannelCount channelCount() const noexcept;

    [[nodiscard]]
    std::size_t sampleCount() const noexcept;

    Sample& at(
        FrameCount frame,
        ChannelCount channel);

    [[nodiscard]]
    std::span<Sample> samples() noexcept;

    void clear() noexcept;

private:
    AudioFormat format_;
    FrameCount frames_;
    std::vector<Sample> samples_;
};
```

This is a simplified excerpt of the interface. The complete implementation also provides const-qualified accessors, format inspection, memory-size calculation and explicit ownership restrictions.

The abstraction establishes several responsibilities:

- Owning audio sample memory
- Maintaining format metadata
- Providing controlled sample access
- Validating frame and channel indices
- Exposing contiguous memory to processing algorithms
- Clearing the buffer to silence

The buffer itself does not perform signal processing.

Its responsibility is to provide a reliable representation of audio data upon which signal processing can operate.

## 10. Interleaved versus planar audio

Multichannel audio can be arranged in memory using different layouts.

### Interleaved audio

Samples belonging to the same frame are stored together.

$$
\begin{array}{c|cccccccc}
\text{Memory index} & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7\\
\text{Sample} & L_0 & R_0 & L_1 & R_1 & L_2 & R_2 & L_3 & R_3
\end{array}
$$

### Planar audio

Samples belonging to the same channel are stored together.

$$
\begin{array}{c|cccc}
\text{Left channel} & L_0 & L_1 & L_2 & L_3\\
\text{Right channel} & R_0 & R_1 & R_2 & R_3
\end{array}
$$

Interleaved layouts are common in audio device interfaces and PCM file representations.

Planar layouts can be convenient for algorithms that process individual channels independently.

Neither layout is inherently superior in every situation. Performance depends on the processing algorithm, memory access patterns, vectorization strategy and target hardware.

For the initial foundation, Buss adopts interleaved audio storage.

### Calculating the sample index

An interleaved sample can be located using:

$$
\text{Index}
= \text{Frame} \times \text{Channel count} + \text{Channel}
$$

For frame 2, channel 1 in a stereo buffer:

$$
\text{Index} = 2 \times 2 + 1 = 5
$$

The corresponding implementation is:

```cpp
std::size_t AudioBuffer::index(
    FrameCount frame,
    ChannelCount channel) const
{
    if (frame >= frames_
        || channel >= format_.channels)
    {
        throw std::out_of_range(
            "Invalid audio sample index");
    }

    return frame * format_.channels + channel;
}
```

Bounds checking prevents invalid frame or channel values from accessing memory outside the allocated buffer.

This is particularly valuable during development, when incorrect indexing can otherwise produce difficult-to-diagnose memory corruption.

## 11. Memory ownership and RAII

One of the primary learning objectives behind Buss is understanding resource ownership in modern C++.

RAII stands for Resource Acquisition Is Initialization.

It binds resource management to the lifetime of an object.

In the case of `AudioBuffer`, the underlying `std::vector` manages the allocation and release of sample memory.

```flowchart
AudioBuffer constructed
-->
Sample memory allocated
-->
Audio processing / access
-->
AudioBuffer destroyed
-->
Sample memory released
```

This avoids manually managing memory through `new`, `delete`, `malloc` and `free`.

It also allows resources to be released automatically when exceptions occur during object construction or execution.

The initial design explicitly disables copying and moving of audio buffers to simplify ownership and preserve internal invariants.

This is a conservative starting point. Future iterations may introduce well-defined move semantics, reusable buffer pools or other ownership models as the audio engine develops.

## 12. Safe memory allocation

The size of an audio buffer is determined by multiplying its frame count by its channel count.

```cpp
const auto totalSamples =
    frames_ * format_.channels;
```

However, multiplication involving large unsigned integers can wrap around.

If this occurs before allocation, the program may allocate less memory than intended.

The constructor therefore checks whether the multiplication can be represented safely.

```cpp
if (frames_ >
    std::numeric_limits<std::size_t>::max()
        / format_.channels)
{
    throw std::length_error(
        "Audio buffer size overflow");
}
```

This check is performed after validating that the channel count is non-zero.

The implementation also checks the resulting sample count against the vector's maximum supported size.

```cpp
if (totalSamples > samples_.max_size())
{
    throw std::length_error(
        "Audio buffer exceeds maximum size");
}
```

Finally, memory is allocated and initialized to silence.

```cpp
samples_.resize(totalSamples, Sample{0});
```

These checks do not guarantee that the requested memory is physically available. Allocation may still fail with an exception.

Nevertheless, they prevent invalid size calculations from silently entering the allocation process.

## 13. Non-owning memory access with std::span

C++20 introduces `std::span`, an abstraction for viewing contiguous memory without owning it.

Buss uses spans to expose its audio sample storage.

```cpp
std::span<Sample>
AudioBuffer::samples() noexcept
{
    return samples_;
}
```

A span provides access to the underlying samples without copying the vector or allocating additional sample storage.

```flowchart
AudioBuffer
-->
std::vector<float> owns sample memory
-->
std::span<float> provides a non-owning view
```

This becomes particularly useful when passing audio data into future DSP algorithms.

A simple gain operation, for example, could accept a span.

```cpp
void applyGain(
    std::span<float> samples,
    float gain) noexcept
{
    for (auto& sample : samples)
    {
        sample *= gain;
    }
}
```

This is an illustration of a possible future processing interface rather than part of the initial foundation.

The DSP function does not need to know how the memory was allocated or which component owns it.

However, a span does not extend the lifetime of the underlying memory. Using it after the owning buffer has been destroyed would result in invalid memory access.

Understanding this distinction between ownership and access is central to systems programming.

## 14. Buffer duration and real-time constraints

An audio buffer also represents a specific duration of audio.

$$
\text{Buffer duration}
= \frac{\text{Frame count}}{\text{Sample rate}}
$$

At 48 kHz, a buffer containing 256 frames represents approximately 5.33 milliseconds of audio.

| Buffer size | Duration at 48 kHz |
|---|---:|
| 64 frames | 1.33 ms |
| 128 frames | 2.67 ms |
| 256 frames | 5.33 ms |
| 512 frames | 10.67 ms |
| 1024 frames | 21.33 ms |

In a real-time audio engine, these durations influence the time available for processing.

A callback operating on 256 frames at 48 kHz may need to complete approximately every 5.33 milliseconds.

Missing a processing deadline can lead to an underrun, potentially producing audible interruptions.

Smaller buffers can reduce buffering latency but increase scheduling frequency and associated overhead.

Larger buffers can provide more processing time per block but may increase latency.

Buffer duration alone does not determine total end-to-end latency. Hardware buffering, operating-system scheduling, resampling, transport and other processing stages also contribute.

## 15. Preparing for real-time audio processing

Real-time audio programming differs from conventional application development because correctness involves both computational results and timing.

A function may produce the correct output but still be unsuitable for real-time audio if it takes an unpredictable amount of time to execute.

Operations commonly avoided in time-sensitive audio callbacks include:

- Dynamic memory allocation
- Blocking synchronization
- File input and output
- Network communication
- Console logging
- Unbounded processing
- Exception propagation

The initial Buss buffer allocates its memory during construction.

Its `clear()` operation reuses existing memory.

```cpp
void AudioBuffer::clear() noexcept
{
    std::fill(
        samples_.begin(),
        samples_.end(),
        Sample{0});
}
```

Creating a span also avoids additional sample allocation.

The checked `at()` interface can throw exceptions for invalid indices, making it more appropriate for validation and general-purpose access than unvalidated real-time processing.

The foundation is therefore designed with future real-time constraints in mind, but it is not yet a validated real-time audio engine.

Predictable execution, scheduling behaviour and deadline compliance will need to be measured in subsequent phases.

## 16. Building the core as a static library

CMake provides the build infrastructure for Buss.

The core module is configured as a static library.

```cmake
add_library(buss_core STATIC
    src/Version.cpp
    src/AudioBuffer.cpp
)

add_library(Buss::Core ALIAS buss_core)

target_include_directories(
    buss_core PUBLIC
    ${CMAKE_CURRENT_SOURCE_DIR}/include
)

target_compile_features(
    buss_core PUBLIC cxx_std_20
)
```

The build process can be understood as:

```flowchart
C++ source files
-->
Compiler
-->
Object files
-->
Static library
-->
Linker
-->
Executable
```

The `Buss::Core` alias provides a consistent dependency interface.

The CLI application and unit tests can both link against the same core library.

```cmake
target_link_libraries(
    buss PRIVATE Buss::Core
)
```

This separation encourages modularity and allows core functionality to be tested independently of the application.

It also provides a foundation for introducing additional libraries such as `Buss::DSP`, `Buss::Engine` and `Buss::HAL`.

## 17. Establishing automated testing

Audio software must behave predictably across different configurations.

GoogleTest is used to establish automated validation of the core components.

An example test verifies that the default stereo Float32 format occupies eight bytes per frame.

```cpp
TEST(AudioFormatTest, StereoFrameSize)
{
    AudioFormat format;

    EXPECT_EQ(
        format.bytesPerFrame(),
        8u);
}
```

Another test verifies sample indexing.

```cpp
TEST(AudioBufferTest, ReadAndWrite)
{
    AudioBuffer buffer(
        AudioFormat{}, 256);

    buffer.at(10, 0) = 0.5f;
    buffer.at(10, 1) = -0.5f;

    EXPECT_FLOAT_EQ(
        buffer.at(10, 0), 0.5f);

    EXPECT_FLOAT_EQ(
        buffer.at(10, 1), -0.5f);
}
```

The proposed foundation test suite contains 19 tests covering:

- Default audio configuration
- PCM storage sizes
- Invalid audio formats
- Buffer construction
- Initial silence
- Sample access
- Interleaved memory layout
- Buffer clearing
- Bounds checking
- Empty buffers
- Multichannel configurations
- Integer overflow protection
- Const-correct access
- Mutable memory views

The purpose is not simply to accumulate tests, but to establish explicit behavioural contracts.

As future modules are introduced, these tests should help identify regressions in the underlying audio infrastructure.

## 18. Debug and Release configurations

Buss maintains separate Debug and Release build configurations.

```bash
cmake --preset debug
cmake --build --preset debug

ctest --test-dir build/debug \
    --output-on-failure
```

Debug builds support development, variable inspection and source-level debugging.

Release builds enable compiler optimizations and provide a more representative environment for performance evaluation.

```bash
cmake --preset release
cmake --build --preset release

ctest --test-dir build/release \
    --output-on-failure
```

Both configurations need to be validated because optimization can expose issues that may not be apparent during ordinary development.

## 19. Memory safety through sanitizers

C++ provides considerable control over memory and hardware resources, but this also introduces opportunities for programming errors.

The foundation introduces optional compiler instrumentation using AddressSanitizer and UndefinedBehaviorSanitizer.

```bash
cmake -S . -B build/sanitize -G Ninja \
    -DCMAKE_BUILD_TYPE=Debug \
    -DBUSS_ENABLE_SANITIZERS=ON

cmake --build build/sanitize

ctest --test-dir build/sanitize \
    --output-on-failure
```

AddressSanitizer helps identify memory errors such as out-of-bounds access and use-after-free.

UndefinedBehaviorSanitizer detects certain operations whose behaviour is undefined under the C++ language rules.

Examples include invalid shifts, signed integer overflow and misaligned pointer access.

These tools provide valuable development-time diagnostics.

They do not prove the absence of memory errors, nor are their instrumented execution timings representative of production real-time performance.

## 20. Continuous integration

The proposed GitHub Actions workflow validates Buss across multiple build environments.

```flowchart
Git push / Pull request
-->
macOS Debug
macOS Release
Linux Debug
Linux Release
Linux Sanitizers
-->
Build and test results
```

Each standard configuration follows the same sequence:

```flowchart
Configure
-->
Compile
-->
Test
```

The sanitizer configuration adds memory and undefined-behaviour instrumentation.

The objective is to identify platform-specific assumptions early and establish reproducible engineering practices.

This does not yet validate embedded hardware, Android Automotive compatibility or automotive safety requirements.

Those environments will require additional toolchains, integration tests and hardware-specific validation.

## 21. Demonstrating the foundation through a CLI

The Buss CLI provides a simple way to inspect the behaviour of the core library without introducing a graphical interface or audio hardware dependency.

The demonstration creates a stereo Float32 buffer containing 256 frames.

```cpp
AudioFormat format;

AudioBuffer buffer(format, 256);

buffer.at(0, 0) = 0.5f;
buffer.at(0, 1) = -0.5f;

buffer.clear();
```

The expected diagnostic output is:

```text
Buss
Version: 0.1.0

Audio format
Sample rate: 48000 Hz
Channels: 2
Frames: 256
Samples: 512
Memory: 2048 bytes

First stereo frame
Left: 0.5
Right: -0.5

Buffer cleared.
Left: 0
Right: 0
```

This demonstrates audio metadata, sample allocation, interleaved indexing and buffer clearing.

It does not generate audible output or communicate with an audio device.

The CLI will gradually evolve into a diagnostic and experimentation interface as Buss gains additional capabilities.

## 22. Engineering decisions and trade-offs

Several deliberate decisions shape the foundation.

| Decision | Rationale | Trade-off |
|---|---|---|
| C++20 | Modern language and library abstractions | Requires a compatible toolchain |
| Float32 | Convenient DSP arithmetic | May not suit every embedded target |
| Interleaved storage | Simple frame-based representation | Channel-wise processing may be less convenient |
| std::vector | Automatic memory ownership | Dynamic allocation during construction |
| std::span | Lightweight memory access | Requires careful lifetime management |
| Checked indexing | Safer development and validation | Additional checks and potential exceptions |
| Static library | Modular compilation and testing | No dynamic module loading |
| Restricted copy and move | Simpler ownership invariants | Reduced flexibility |

These decisions are intentionally limited to the requirements of the foundation.

As the project develops, profiling and experimentation should determine which abstractions remain appropriate.

## 23. Current limitations

The scope of Step 01 is deliberately narrow.

The foundation does not yet include:

- Audio device input or output
- PCM file decoding
- Sample rate conversion
- DSP algorithms
- Real-time scheduling
- Concurrent audio streams
- Lock-free communication
- Audio focus management
- Multi-zone audio routing
- Linux audio integration
- Android Automotive integration
- Hardware abstraction implementations

Buss is also not an automotive safety-certified product or a replacement for an existing production audio middleware platform.

Its purpose is to explore the engineering principles behind such systems.

## 24. Direction ahead — Core DSP

Once the foundation has been implemented and validated, the next phase will introduce digital signal processing.

The proposed DSP module will explore:

```tree
Buss::DSP
├── Signal generators
├── Gain processing
├── Audio mixing
├── Biquad filters
├── Delay lines
├── Circular buffers
└── Signal analysis
```

This phase will connect the mathematical foundations of DSP with the C++ infrastructure established in Step 01.

For example, a signal generator will populate an audio buffer, a gain processor will modify its amplitude, and a mixer will combine independent signals.

Subsequent phases will investigate real-time processing graphs, concurrency, audio stream management, routing policies and platform-specific integration.

The long-term direction is to progressively move from portable C++ simulation toward Linux audio, embedded hardware and Android Automotive.

## 25. Learning alongside implementation

Buss is also a structured learning project.

Alongside implementation, I am studying modern C++, digital signal processing, memory management, build systems and embedded software engineering.

Some of the resources informing this journey include:

- *A Tour of C++* — Bjarne Stroustrup
- *The Scientist and Engineer's Guide to Digital Signal Processing* — Steven W. Smith
- C++ Core Guidelines
- CMake documentation
- GoogleTest documentation
- LLVM sanitizer documentation

The intention is to connect theoretical concepts with concrete engineering problems.

Instead of studying RAII, memory layouts or compile-time evaluation in isolation, I want to understand why these concepts matter when building an actual audio system.

## 26. Closing thoughts

The first step of Buss is not particularly concerned with producing sound.

It is concerned with establishing the conditions under which sound can eventually be processed reliably.

A sample representation, an audio format and a memory buffer may appear to be relatively small abstractions. However, they influence almost every component that will follow.

The foundation is an opportunity to understand the relationship between digital audio theory and modern systems programming.

As Buss evolves, I intend to document not only the successful implementations but also the mistakes, architectural changes, performance trade-offs and questions that emerge along the way.

The goal is to build a deeper understanding of audio software engineering, one layer at a time.

---

**Project:** Buss

**Development phase:** Step 01 — Foundation

**Language:** C++20

**Domain:** Automotive Audio / DSP / Embedded Systems

**Source code:** https://github.com/neuralmanacle/buss

**Engineering journal:** https://www.neuralmanacle.blog

*An independent engineering project by Neural Manacle.*