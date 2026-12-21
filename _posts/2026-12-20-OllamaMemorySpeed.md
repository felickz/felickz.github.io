---
layout: post
title: "I almost spent $268 on RAM before checking Task Manager"
date: 2026-12-20 20:45:00 -0500
categories: Dev
thumbnail: /assets/art/ram.webp
summary: "One BIOS change took my RAM from 2133 to 2667 MT/s. How much faster was Ollama?"
---

I had a $267.96 kit of DDR4 pulled up on Amazon and a pretty simple question for Codex. How many seconds would buying this stuff actually save me when generating code locally?

A few screenshots of Task Manager later, we had a much cheaper experiment to run. I already owned DDR4-2666. I'd been running it at **2133**.

**Update (December 21, 2026)** — I’ve added links to both [PowerShell scripts and the setup instructions](https://github.com/felickz/scripts/tree/main/pwsh/AI/Ollama) so you can try these benchmarks on your own machine.

## How did I end up with 40 GB of RAM?

I started with two 4 GB sticks of G.SKILL Ripjaws V. When I added two 16 GB sticks, I kept the original pair. Hey, another 8 GB! That filled all four slots on my MSI B350 Gaming Plus. The kit in my Amazon cart would have replaced the two 4 GB sticks and taken me to 64 GB.

The rest of the machine is a Ryzen 7 5700X3D and an RTX 4070 Ti SUPER with 16 GB of VRAM. I was trying out local chat and coding models in Ollama on Windows.

In **Task Manager → Performance → Memory**, the number that caught our attention was the speed down at the bottom. I had Codex check what was actually in each slot using PowerShell.

```powershell
Get-CimInstance Win32_PhysicalMemory |
    Format-Table DeviceLocator, PartNumber, ConfiguredClockSpeed, ConfiguredVoltage
```

| Installed sticks | Part number | Rated | Configured |
|---|---|---:|---:|
| 2 × 16 GB | F4-2666C15-16GVR | 2666 MT/s | 2133 MT/s |
| 2 × 4 GB | F4-2666C15-4GVR | 2666 MT/s | 2133 MT/s |

Both kits had a 2666 profile at 1.20 V. Before rebooting, I asked Codex to save a baseline so we could run the same tests on the other side of the BIOS change.

I enabled **A-XMP** in the MSI BIOS and selected the 2666 profile. Windows reported **2667 MT/s** on all four sticks afterward. Same 40 GB. Same 1.20 V. Total cost so far, $0.

## Why is the memory graph flat?

Partway through the second round I was watching Task Manager. The CPU and GPU were busy, yet RAM usage was sitting at 19.2 GB with another 20.7 GB available. Was I even testing the RAM?

Think about reading the same 7 GB over and over. The graph stays flat because you're still using the same 7 GB. How quickly you can read it is a different question.

That's the distinction between **capacity** and **bandwidth**. At dual-channel DDR4-2133, the theoretical bandwidth is about 34.1 GB/s. At 2667 it's 42.7 GB/s, up 25%. Whether that helps depends on where the model is doing its work.

## Same model, two very different results

Ollama could fit all 25 layers of GPT-OSS 20B on my GPU at the 4K context we tested. To give system RAM some work, we ran the same coding prompt again with Ollama's `num_gpu` set to 10. That put 10 layers on the GPU and left 15 on the CPU. We repeated both configurations after the reboot.

| GPT-OSS 20B placement | 2133 tok/s | 2667 tok/s | Change |
|---|---:|---:|---:|
| 25 of 25 layers on GPU | 135.86 | 131.31 | −3.3% |
| 10 of 25 layers on GPU | 11.58 | 14.61 | **+26.2%** |

Here's the answer to my original question. At the measured hybrid speeds, generating 1,000 tokens would take **86.4 seconds before and 68.4 seconds after**. I'd save about 18 seconds. With everything on the GPU the difference was about a quarter of a second in the other direction.

The hybrid result tracked the theoretical bandwidth increase surprisingly closely. Even then, I'd much rather wait seven or eight seconds for the GPU to do the whole job!

## How about the models I'd actually use?

For a second test I wanted something a little closer to home. I coach hockey, so we gave each model this coding task.

> Write a Python function to allocate whole minutes among three hockey stations as evenly as possible, returning a list, and show five tests. Explain edge cases. Provide at least 350 words.

We capped output at 256 tokens to time a consistent slice of each response. We didn't grade the code. This shorter prompt also explains why there's a separate set of GPT-OSS results below.

| Ollama model | 2133 tok/s | 2667 tok/s | Change | Seconds per 1,000 tokens, before → after |
|---|---:|---:|---:|---:|
| `gpt-oss:20b` | 113.21 | 131.96 | +16.6% | 8.8 → 7.6 |
| `gemma4:26b` | 49.32 | 85.01 | +72.4% | 20.3 → 11.8 |
| `gemma4:31b` | 8.08 | 9.79 | +21.2% | 123.8 → 102.1 |

**Did a BIOS setting really make Gemma 26B 72% faster?** That's what the stopwatch says about those two sessions. I wouldn't promise anyone else that result.

For one thing, the reboot gave Windows a fresh start. Gemma 26B had about 17 GiB of free system memory during the first test and 24 GiB during the second. We also had [NVIDIA's nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html) sampling the card while Ollama generated each answer.

| Short coding test | Average GPU watts before | Average GPU watts after |
|---|---:|---:|
| GPT-OSS 20B | 118 | 206 |
| Gemma 4 26B | 51 | 90 |
| Gemma 4 31B | 28 | 36 |

Those are graphics card readings only. The GPU was drawing quite a bit more power on the second pass. It could have spent less time waiting on the CPU, but we didn't isolate that from other changes in system load. Even GPT-OSS went up 16.6% on the short prompt and down 3.3% on the longer GPU-only test. I'd want another run back at 2133 after a clean boot before giving A-XMP credit for the whole jump.

Gemma 31B is the one I'd use to test faster RAM again. Only 39 of its 61 layers fit on my GPU, and Ollama logged about 7.1 GiB of host-side model buffers. Saving nearly 22 seconds per 1,000 tokens is something I'd notice.

## Which local model should I use?

Here's the cheat sheet I want handy when I open the model picker. **I start with GPT-OSS 20B for text, switch to Gemma 26B for screenshots, and save Gemma 31B for a second opinion.** I measured speed on this PC. These picks are my starting points for each job, and I haven't scored the models for accuracy.

| What I'm doing | My first pick | Why I'd use it |
|---|---|---|
| Asking a general question or drafting an email | `gpt-oss:20b` | At 132 tokens/sec on the short test, I can ask follow-ups without much waiting. |
| Looking up something current | `gpt-oss:20b` + a search tool | Let the tool fetch the sources and the model summarize them. The search query leaves my PC, so I keep private code out of it. |
| Writing a function, debugging or adding tests | `gpt-oss:20b` | Fast enough to try a fix, read the test failure and try again. |
| Reviewing tricky code or a security-sensitive change | `gemma4:31b` | At about 10 tokens/sec, I'd give it a focused diff and ask what assumptions I missed. I verify findings against the code, tests and vendor guidance. |
| Running a coding agent in VS Code | `gpt-oss:20b-vscode` | My 64K variant leaves more room for files, tool calls and test output. All 25 layers still fit on my GPU in a short test. |
| Running a fully local agent that reads screenshots | `gemma4:26b` | It accepts images and tool calls. For offline work I'd give it only local tools. |
| Filling out a web form from a screenshot | `gemma4:26b` + browser automation | I'd use the model to identify fields, a browser tool to fill them in and a manual review before submitting. |

The [VS Code variant](https://github.com/felickz/scripts/blob/main/pwsh/AI/Ollama/Modelfile.vscode) uses the same GPT-OSS weights with a different context setting. To check what's actually loaded, run `ollama ps` while the model is answering. The context number in the picker can be higher than what Ollama allocated.

## How we timed it

For the RAM test, I ran [Ollama-Benchmark.ps1](https://github.com/felickz/scripts/blob/main/pwsh/AI/Ollama/Ollama-Benchmark.ps1) with `-Phase before` at 2133 and `-Phase after` once I’d rebooted at 2667. For the hockey prompt, I used [Compare-LocalModels.ps1](https://github.com/felickz/scripts/blob/main/pwsh/AI/Ollama/Compare-LocalModels.ps1) to run the same task across models.

We used PowerShell against the [local Ollama API](https://docs.ollama.com/api/introduction) on Ollama 0.40.25 with NVIDIA driver 621.47. Each test had a warm-up followed by three timed runs. We used a 4,096-token context, temperature 0, seed 42 and the median generation rate. For the hockey prompt, thinking was set to low on GPT-OSS and off on Gemma.

Ollama returns the generated token count and generation time in nanoseconds. Here's the math behind the tables.

```powershell
$tokensPerSecond = 1e9 * $response.eval_count / $response.eval_duration
$secondsPerThousand = 1000 / $tokensPerSecond
```

The time estimates exclude loading the model, reading the prompt and running any tools. To see where a model is running on your own machine, try `ollama ps` in a second terminal while it's answering.

## So did I buy the RAM?

Nope. I kept the 40 GB. If I start running models that won't fit, I'll revisit the 64 GB question. For now the best part of this little exercise was finding out I'd already paid for faster RAM years ago.

One last thing if you're trying this with a couple of mismatched kits like mine. Check the profile your sticks actually support and run a dedicated memory stability test. Finishing a few Ollama benchmarks doesn't tell you that every bit of RAM is stable.
