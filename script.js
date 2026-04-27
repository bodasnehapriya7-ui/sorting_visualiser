const algorithmSelect = document.getElementById("algorithm-select");
const arraySizeInput = document.getElementById("array-size");
const arraySizeValue = document.getElementById("array-size-value");
const speedControl = document.getElementById("speed-control");
const speedValue = document.getElementById("speed-value");
const shuffleBtn = document.getElementById("shuffle-btn");
const playBtn = document.getElementById("play-btn");
const pauseBtn = document.getElementById("pause-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const barsContainer = document.getElementById("bars");
const algorithmTitle = document.getElementById("algorithm-title");
const algorithmName = document.getElementById("algorithm-name");
const algorithmDescription = document.getElementById("algorithm-description");
const bestCase = document.getElementById("best-case");
const averageCase = document.getElementById("average-case");
const worstCase = document.getElementById("worst-case");
const spaceCase = document.getElementById("space-case");
const statusText = document.getElementById("status-text");
const stepCount = document.getElementById("step-count");
const arraySizeLabel = document.getElementById("array-size-label");
const algorithmCount = document.getElementById("algorithm-count");

const algorithms = {
  bubble: {
    label: "Bubble Sort",
    description: "Compares neighboring values and keeps bubbling the largest element to the end on each pass.",
    complexity: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)", space: "O(1)" },
    buildSteps(values) {
      const arr = [...values];
      const steps = [snapshot(arr, [], [], [], "Initial array generated.")];
      for (let end = arr.length - 1; end > 0; end -= 1) {
        for (let i = 0; i < end; i += 1) {
          steps.push(snapshot(arr, [i, i + 1], [], range(end + 1, arr.length - 1), `Compare ${arr[i]} and ${arr[i + 1]}.`));
          if (arr[i] > arr[i + 1]) {
            [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
            steps.push(snapshot(arr, [], [i, i + 1], range(end + 1, arr.length - 1), `Swap ${arr[i]} and ${arr[i + 1]}.`));
          }
        }
        steps.push(snapshot(arr, [], [end], range(end, arr.length - 1), `${arr[end]} is now in its sorted position.`));
      }
      steps.push(snapshot(arr, [], [], arr.map((_, index) => index), "Array sorted with Bubble Sort."));
      return steps;
    }
  },
  selection: {
    label: "Selection Sort",
    description: "Finds the minimum value in the unsorted section and places it at the next sorted position.",
    complexity: { best: "O(n^2)", average: "O(n^2)", worst: "O(n^2)", space: "O(1)" },
    buildSteps(values) {
      const arr = [...values];
      const steps = [snapshot(arr, [], [], [], "Initial array generated.")];
      for (let start = 0; start < arr.length - 1; start += 1) {
        let minIndex = start;
        steps.push(snapshot(arr, [start], [], range(0, start - 1), `Start scanning from index ${start}.`));
        for (let j = start + 1; j < arr.length; j += 1) {
          steps.push(snapshot(arr, [minIndex, j], [], range(0, start - 1), `Compare current minimum ${arr[minIndex]} with ${arr[j]}.`));
          if (arr[j] < arr[minIndex]) {
            minIndex = j;
            steps.push(snapshot(arr, [start, minIndex], [], range(0, start - 1), `${arr[minIndex]} becomes the new minimum.`));
          }
        }
        if (minIndex !== start) {
          [arr[start], arr[minIndex]] = [arr[minIndex], arr[start]];
          steps.push(snapshot(arr, [], [start, minIndex], range(0, start), `Place ${arr[start]} into position ${start}.`));
        }
        steps.push(snapshot(arr, [], [], range(0, start), "Left side is sorted."));
      }
      steps.push(snapshot(arr, [], [], arr.map((_, index) => index), "Array sorted with Selection Sort."));
      return steps;
    }
  },
  insertion: {
    label: "Insertion Sort",
    description: "Builds the sorted portion one item at a time by inserting each value into the correct spot.",
    complexity: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)", space: "O(1)" },
    buildSteps(values) {
      const arr = [...values];
      const steps = [snapshot(arr, [], [], [0], "Initial array generated.")];
      for (let i = 1; i < arr.length; i += 1) {
        const key = arr[i];
        let j = i - 1;
        steps.push(snapshot(arr, [i], [], range(0, i - 1), `Insert ${key} into the sorted section.`));
        while (j >= 0 && arr[j] > key) {
          steps.push(snapshot(arr, [j, j + 1], [], range(0, i - 1), `Shift ${arr[j]} to the right.`));
          arr[j + 1] = arr[j];
          steps.push(snapshot(arr, [], [j, j + 1], range(0, i - 1), `Moved ${arr[j + 1]} one step right.`));
          j -= 1;
        }
        arr[j + 1] = key;
        steps.push(snapshot(arr, [], [j + 1], range(0, i), `${key} inserted at index ${j + 1}.`));
      }
      steps.push(snapshot(arr, [], [], arr.map((_, index) => index), "Array sorted with Insertion Sort."));
      return steps;
    }
  },
  merge: {
    label: "Merge Sort",
    description: "Recursively splits the array and merges sorted halves back together in order.",
    complexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(n)" },
    buildSteps(values) {
      const arr = [...values];
      const steps = [snapshot(arr, [], [], [], "Initial array generated.")];

      const mergeSort = (left, right) => {
        if (left >= right) {
          return;
        }

        const mid = Math.floor((left + right) / 2);
        mergeSort(left, mid);
        mergeSort(mid + 1, right);

        const merged = [];
        let i = left;
        let j = mid + 1;

        while (i <= mid && j <= right) {
          steps.push(snapshot(arr, [i, j], [], [], `Compare ${arr[i]} and ${arr[j]} during merge.`));
          if (arr[i] <= arr[j]) {
            merged.push(arr[i]);
            i += 1;
          } else {
            merged.push(arr[j]);
            j += 1;
          }
        }

        while (i <= mid) {
          merged.push(arr[i]);
          i += 1;
        }

        while (j <= right) {
          merged.push(arr[j]);
          j += 1;
        }

        merged.forEach((value, index) => {
          arr[left + index] = value;
          steps.push(snapshot(arr, [], [left + index], [], `Write ${value} back to the array.`));
        });
      };

      mergeSort(0, arr.length - 1);
      steps.push(snapshot(arr, [], [], arr.map((_, index) => index), "Array sorted with Merge Sort."));
      return steps;
    }
  },
  quick: {
    label: "Quick Sort",
    description: "Chooses a pivot, partitions the array around it, then sorts the smaller sections recursively.",
    complexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n^2)", space: "O(log n)" },
    buildSteps(values) {
      const arr = [...values];
      const steps = [snapshot(arr, [], [], [], "Initial array generated.")];

      const partition = (low, high) => {
        const pivot = arr[high];
        let storeIndex = low;
        steps.push(snapshot(arr, [high], [], [], `Choose ${pivot} as the pivot.`));
        for (let j = low; j < high; j += 1) {
          steps.push(snapshot(arr, [j, high], [], [], `Compare ${arr[j]} with pivot ${pivot}.`));
          if (arr[j] < pivot) {
            [arr[storeIndex], arr[j]] = [arr[j], arr[storeIndex]];
            steps.push(snapshot(arr, [], [storeIndex, j], [], `Move ${arr[storeIndex]} before the pivot.`));
            storeIndex += 1;
          }
        }
        [arr[storeIndex], arr[high]] = [arr[high], arr[storeIndex]];
        steps.push(snapshot(arr, [], [storeIndex, high], [], `Pivot ${arr[storeIndex]} moved into place.`));
        return storeIndex;
      };

      const quickSort = (low, high) => {
        if (low < high) {
          const pivotIndex = partition(low, high);
          quickSort(low, pivotIndex - 1);
          quickSort(pivotIndex + 1, high);
        }
      };

      quickSort(0, arr.length - 1);
      steps.push(snapshot(arr, [], [], arr.map((_, index) => index), "Array sorted with Quick Sort."));
      return steps;
    }
  }
};

let baseArray = [];
let steps = [];
let currentStep = 0;
let playTimer = null;

function snapshot(values, active = [], swapped = [], sorted = [], message = "") {
  return {
    values: [...values],
    active: [...active],
    swapped: [...swapped],
    sorted: [...sorted],
    message
  };
}

function range(start, end) {
  if (start > end) {
    return [];
  }
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

function createRandomArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 95) + 5);
}

function populateAlgorithms() {
  Object.entries(algorithms).forEach(([key, value]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = value.label;
    algorithmSelect.appendChild(option);
  });
  algorithmCount.textContent = String(Object.keys(algorithms).length);
}

function speedMultiplier() {
  return (Number(speedControl.value) / 30).toFixed(1);
}

function stepDelay() {
  const speed = Number(speedControl.value);
  return Math.max(60, 700 - speed * 6);
}

function refreshMetadata() {
  const selected = algorithms[algorithmSelect.value];
  algorithmTitle.textContent = selected.label;
  algorithmName.textContent = selected.label;
  algorithmDescription.textContent = selected.description;
  bestCase.textContent = selected.complexity.best;
  averageCase.textContent = selected.complexity.average;
  worstCase.textContent = selected.complexity.worst;
  spaceCase.textContent = selected.complexity.space;
}

function buildSimulation(resetStep = true) {
  pausePlayback();
  refreshMetadata();
  steps = algorithms[algorithmSelect.value].buildSteps(baseArray);
  currentStep = resetStep ? 0 : Math.min(currentStep, steps.length - 1);
  renderStep();
}

function renderStep() {
  const frame = steps[currentStep];
  if (!frame) {
    return;
  }

  barsContainer.innerHTML = "";
  const maxValue = Math.max(...frame.values);

  frame.values.forEach((value, index) => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.dataset.value = value;
    bar.style.height = `${(value / maxValue) * 100}%`;

    if (frame.active.includes(index)) {
      bar.classList.add("is-active");
    }
    if (frame.swapped.includes(index)) {
      bar.classList.add("is-swap");
    }

    if (frame.sorted.includes(index) && !frame.active.includes(index)) {
      bar.classList.add("is-sorted");
    }

    barsContainer.appendChild(bar);
  });

  stepCount.textContent = `${currentStep + 1} / ${steps.length}`;
  statusText.textContent = frame.message;
  prevBtn.disabled = currentStep === 0;
  nextBtn.disabled = currentStep === steps.length - 1;
  playBtn.disabled = currentStep === steps.length - 1 && !playTimer;
}

function goToStep(nextIndex) {
  currentStep = Math.max(0, Math.min(nextIndex, steps.length - 1));
  renderStep();
}

function nextStep() {
  if (currentStep < steps.length - 1) {
    goToStep(currentStep + 1);
  } else {
    pausePlayback();
  }
}

function previousStep() {
  if (currentStep > 0) {
    goToStep(currentStep - 1);
  }
}

function pausePlayback() {
  if (playTimer) {
    window.clearInterval(playTimer);
    playTimer = null;
  }
  playBtn.disabled = currentStep === steps.length - 1;
}

function playPlayback() {
  if (currentStep >= steps.length - 1) {
    goToStep(0);
  }
  pausePlayback();
  playBtn.disabled = true;
  playTimer = window.setInterval(() => {
    if (currentStep >= steps.length - 1) {
      pausePlayback();
      renderStep();
      return;
    }
    nextStep();
  }, stepDelay());
}

function regenerateArray() {
  baseArray = createRandomArray(Number(arraySizeInput.value));
  arraySizeValue.textContent = arraySizeInput.value;
  arraySizeLabel.textContent = arraySizeInput.value;
  buildSimulation(true);
}

algorithmSelect.addEventListener("change", () => buildSimulation(true));
arraySizeInput.addEventListener("input", regenerateArray);
speedControl.addEventListener("input", () => {
  speedValue.textContent = `${speedMultiplier()}x`;
  if (playTimer) {
    playPlayback();
  }
});
shuffleBtn.addEventListener("click", regenerateArray);
playBtn.addEventListener("click", playPlayback);
pauseBtn.addEventListener("click", pausePlayback);
prevBtn.addEventListener("click", () => {
  pausePlayback();
  previousStep();
});
nextBtn.addEventListener("click", () => {
  pausePlayback();
  nextStep();
});

populateAlgorithms();
algorithmSelect.value = "bubble";
speedValue.textContent = `${speedMultiplier()}x`;
regenerateArray();
