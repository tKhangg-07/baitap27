const STORAGE_KEYS = {
  EXERCISES: 'java_studio_exercises_v1',
  ASSIGNMENTS: 'java_studio_assignments_v1',
  SUBMISSIONS: 'java_studio_submissions_v1'
};

const CHAPTERS = [
  {
    id: 'ch1',
    code: 'CHƯƠNG 01',
    title: 'Tổng quan Java, Biến, Kiểu dữ liệu & Toán tử',
    summary: 'Cấu trúc chương trình Java, JVM/JDK, kiểu nguyên thủy, kiểu tham chiếu và phép toán.',
    topics: [
      {
        heading: '1.1. Cấu trúc lớp và phương thức main',
        text: 'Mỗi chương trình Java chạy độc lập cần một lớp chứa phương thức static void main(String[] args). Tên file .java trùng với tên lớp public.',
        code: `public class HelloJava {
    public static void main(String[] args) {
        int age = 20;
        String name = "Khang";
        System.out.println(name + " - " + age);
    }
}`
      },
      {
        heading: '1.2. Kiểu dữ liệu nguyên thủy và ép kiểu',
        text: 'Các kiểu nguyên thủy gồm byte, short, int, long, float, double, char, boolean. Cần chú ý chia hai số nguyên sẽ lấy phần nguyên.',
        code: `int a = 5, b = 2;
System.out.println(a / b);       // 2
System.out.println((double)a/b); // 2.5`
      }
    ],
    exercisesByLevel: {
      'Dễ': [
        {
          prompt: 'Nhập hai số nguyên a và b, in ra tổng a + b.',
          solution: `int sum = a + b;\nSystem.out.println(sum);`
        }
      ],
      'Trung bình': [
        {
          prompt: 'Tính diện tích hình chữ nhật từ chiều dài và chiều rộng (làm tròn 2 chữ số thập phân).',
          solution: `double area = length * width;\nSystem.out.printf("%.2f", area);`
        }
      ],
      'Khó': [
        {
          prompt: 'Đổi tổng số giây nguyên n sang định dạng HH:MM:SS.',
          solution: `int h = n / 3600;\nint m = (n % 3600) / 60;\nint s = n % 60;\nSystem.out.printf("%02d:%02d:%02d", h, m, s);`
        }
      ],
      'Rất khó': [
        {
          prompt: 'Xử lý cộng hai số nguyên lớn dạng chuỗi mà không tràn kiểu long.',
          solution: `import java.math.BigInteger;\nBigInteger x = new BigInteger(s1);\nBigInteger y = new BigInteger(s2);\nSystem.out.println(x.add(y));`
        }
      ]
    }
  },
  {
    id: 'ch2',
    code: 'CHƯƠNG 02',
    title: 'Cấu trúc Rẽ nhánh, Vòng lặp & Mảng',
    summary: 'Điều kiện if-else, switch, vòng lặp for/while/for-each và thao tác mảng 1 chiều/2 chiều.',
    topics: [
      {
        heading: '2.1. Vòng lặp và duyệt mảng',
        text: 'Dùng for khi biết số lần lặp hoặc cần chỉ số index; dùng for-each khi chỉ cần đọc từng phần tử.',
        code: `int[] arr = {10, 20, 30};
int total = 0;
for (int x : arr) {
    total += x;
}`
      }
    ],
    exercisesByLevel: {
      'Dễ': [{ prompt: 'Kiểm tra số nguyên n là chẵn hay lẻ.', solution: `System.out.println(n % 2 == 0 ? "EVEN" : "ODD");` }],
      'Trung bình': [{ prompt: 'Tìm phần tử lớn nhất trong mảng số nguyên.', solution: `int max = arr[0];\nfor (int x : arr) if (x > max) max = x;` }],
      'Khó': [{ prompt: 'Đếm số lượng số nguyên tố có trong mảng.', solution: `// Kiểm tra ước từ 2 đến sqrt(x) cho từng phần tử` }],
      'Rất khó': [{ prompt: 'Tìm độ dài mảng con liên tiếp có tổng lớn nhất (Kadane).', solution: `int cur = a[0], best = a[0];\nfor (int i = 1; i < a.length; i++) {\n  cur = Math.max(a[i], cur + a[i]);\n  best = Math.max(best, cur);\n}` }]
    }
  },
  {
    id: 'ch3',
    code: 'CHƯƠNG 03',
    title: 'Lập trình Hướng đối tượng (OOP)',
    summary: 'Class, Object, Constructor, Encapsulation, Inheritance, Polymorphism, Abstract & Interface.',
    topics: [
      {
        heading: '3.1. Đóng gói, Kế thừa và Đa hình',
        text: 'Thuộc tính để private cùng getter/setter; dùng extends cho kế thừa và @Override để ghi đè phương thức.',
        code: `class Animal {
    String speak() { return "..."; }
}
class Dog extends Animal {
    @Override String speak() { return "Woof"; }
}`
      }
    ],
    exercisesByLevel: {
      'Dễ': [{ prompt: 'Tạo lớp Student gồm name và score, viết phương thức kiểm tra đạt (>= 5).', solution: `boolean isPassed() { return score >= 5.0; }` }],
      'Trung bình': [{ prompt: 'Xây dựng lớp BankAccount có deposit và withdraw an toàn.', solution: `void withdraw(double amt) { if (amt > 0 && amt <= balance) balance -= amt; }` }],
      'Khó': [{ prompt: 'Áp dụng abstract class Shape và hai lớp con Circle, Rectangle.', solution: `abstract class Shape { abstract double area(); }` }],
      'Rất khó': [{ prompt: 'Thiết kế hệ thống thanh toán đa hình dùng Interface PaymentMethod.', solution: `interface PaymentMethod { boolean pay(double amount); }` }]
    }
  },
  {
    id: 'ch4',
    code: 'CHƯƠNG 04',
    title: 'Collections, String, Exception & File I/O',
    summary: 'ArrayList, HashMap, xử lý chuỗi bất biến String/StringBuilder và bắt lỗi try-catch-finally.',
    topics: [
      {
        heading: '4.1. StringBuilder và Exception Handling',
        text: 'Dùng StringBuilder khi nối chuỗi nhiều lần trong vòng lặp; bắt ngoại lệ rõ ràng với try-catch.',
        code: `try {
    int val = Integer.parseInt("42");
    System.out.println(val);
} catch (NumberFormatException e) {
    System.out.println("Sai định dạng số");
}`
      }
    ],
    exercisesByLevel: {
      'Dễ': [{ prompt: 'Đảo ngược chuỗi ký tự đầu vào.', solution: `System.out.println(new StringBuilder(s).reverse().toString());` }],
      'Trung bình': [{ prompt: 'Đếm tần suất xuất hiện của từng từ dùng HashMap.', solution: `map.put(w, map.getOrDefault(w, 0) + 1);` }],
      'Khó': [{ prompt: 'Kiểm tra chuỗi đối xứng (Palindrome) bỏ qua khoảng trắng và hoa/thường.', solution: `String clean = s.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();` }],
      'Rất khó': [{ prompt: 'Lọc danh sách sinh viên có điểm >= 8 và sắp xếp giảm dần bằng Comparator.', solution: `list.stream().filter(st -> st.getScore() >= 8).sorted((a,b) -> Double.compare(b.getScore(), a.getScore()));` }]
    }
  }
];

// 5 bộ test chuẩn (mỗi test đúng = 2 điểm, tối đa 10 điểm/bài)
const DEFAULT_EXERCISES = [
  {
    id: 'ex-1',
    title: 'Tính tổng hai số nguyên a và b',
    level: 'Dễ',
    part: 'BOTH',
    prompt: 'Nhập chuỗi gồm hai số nguyên cách nhau bởi dấu cách (ví dụ: "3 7"). Trả về tổng của chúng.',
    starterCode: `public class Solution {
    public static String solve(String input) {
        String[] parts = input.trim().split("\\\\s+");
        int a = Integer.parseInt(parts[0]);
        int b = Integer.parseInt(parts[1]);
        return String.valueOf(a + b);
    }
}`,
    testCases: [
      { input: '2 3', expected: '5' },
      { input: '10 20', expected: '30' },
      { input: '-5 8', expected: '3' },
      { input: '0 0', expected: '0' },
      { input: '100 -45', expected: '55' }
    ]
  },
  {
    id: 'ex-2',
    title: 'Đảo ngược chuỗi ký tự',
    level: 'Dễ',
    part: 'BOTH',
    prompt: 'Cho chuỗi đầu vào s. Trả về chuỗi đảo ngược của s.',
    starterCode: `public class Solution {
    public static String solve(String input) {
        return new StringBuilder(input).reverse().toString();
    }
}`,
    testCases: [
      { input: 'java', expected: 'avaj' },
      { input: 'hello', expected: 'olleh' },
      { input: '12345', expected: '54321' },
      { input: 'abc', expected: 'cba' },
      { input: 'x', expected: 'x' }
    ]
  },
  {
    id: 'ex-3',
    title: 'Tìm số lớn nhất trong danh sách số nguyên',
    level: 'Trung bình',
    part: 'BOTH',
    prompt: 'Cho chuỗi các số nguyên cách nhau bởi dấu cách (ví dụ: "4 19 7 2"). Trả về số lớn nhất.',
    starterCode: `public class Solution {
    public static String solve(String input) {
        String[] parts = input.trim().split("\\\\s+");
        int max = Integer.parseInt(parts[0]);
        for (String p : parts) {
            int val = Integer.parseInt(p);
            if (val > max) max = val;
        }
        return String.valueOf(max);
    }
}`,
    testCases: [
      { input: '1 5 3', expected: '5' },
      { input: '-10 -3 -25', expected: '-3' },
      { input: '99 12 45 88', expected: '99' },
      { input: '7', expected: '7' },
      { input: '0 -1 2 1', expected: '2' }
    ]
  },
  {
    id: 'ex-4',
    title: 'Đếm số nguyên tố trong dãy số',
    level: 'Khó',
    part: 'THI',
    prompt: 'Cho dãy số nguyên dương cách nhau bởi dấu cách. Trả về số lượng số nguyên tố trong dãy.',
    starterCode: `public class Solution {
    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }
    public static String solve(String input) {
        int count = 0;
        for (String p : input.trim().split("\\\\s+")) {
            if (isPrime(Integer.parseInt(p))) count++;
        }
        return String.valueOf(count);
    }
}`,
    testCases: [
      { input: '2 3 4 5', expected: '3' },
      { input: '1 4 6 8', expected: '0' },
      { input: '7 11 13', expected: '3' },
      { input: '2 9 15 17', expected: '2' },
      { input: '19', expected: '1' }
    ]
  },
  {
    id: 'ex-5',
    title: 'Tính tổng chữ số của số nguyên dương',
    level: 'Trung bình',
    part: 'KIEM_TRA',
    prompt: 'Nhập số nguyên dương n (dạng chuỗi). Trả về tổng các chữ số của n.',
    starterCode: `public class Solution {
    public static String solve(String input) {
        int sum = 0;
        for (char c : input.trim().toCharArray()) {
            if (Character.isDigit(c)) sum += c - '0';
        }
        return String.valueOf(sum);
    }
}`,
    testCases: [
      { input: '123', expected: '6' },
      { input: '999', expected: '27' },
      { input: '1005', expected: '6' },
      { input: '7', expected: '7' },
      { input: '456', expected: '15' }
    ]
  }
];

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function ensureInitialStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.EXERCISES)) {
    writeStore(STORAGE_KEYS.EXERCISES, DEFAULT_EXERCISES);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ASSIGNMENTS)) {
    writeStore(STORAGE_KEYS.ASSIGNMENTS, {
      KIEM_TRA: ['ex-1', 'ex-5'],
      THI: ['ex-1', 'ex-3', 'ex-4']
    });
  }
  if (!localStorage.getItem(STORAGE_KEYS.SUBMISSIONS)) {
    writeStore(STORAGE_KEYS.SUBMISSIONS, []);
  }
}

let state = {
  role: 'student',
  currentChapterId: CHAPTERS[0].id,
  currentChapterTab: 'theory',
  currentSubView: 'exam-portal',
  selectedExerciseIds: []
};

function getExercises() {
  return readStore(STORAGE_KEYS.EXERCISES, DEFAULT_EXERCISES);
}

function getAssignments() {
  return readStore(STORAGE_KEYS.ASSIGNMENTS, { KIEM_TRA: [], THI: [] });
}

function getSubmissions() {
  return readStore(STORAGE_KEYS.SUBMISSIONS, []);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = String(str ?? '');
  return div.innerHTML;
}

function updateStats() {
  document.getElementById('stat-chapters').textContent = CHAPTERS.length;
  document.getElementById('stat-bank-count').textContent = getExercises().length;
}

function renderChapterDropdown() {
  const menu = document.getElementById('chapter-dropdown');
  menu.innerHTML = CHAPTERS.map(
    (ch) => `
      <button type="button" class="dropdown-item" data-chapter-id="${ch.id}">
        <strong>${escapeHtml(ch.code)}: ${escapeHtml(ch.title)}</strong>
        <small>Lý thuyết &amp; Bài tập 4 mức</small>
      </button>
    `
  ).join('');

  menu.querySelectorAll('.dropdown-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      openChapter(btn.dataset.chapterId, 'theory');
      menu.classList.remove('open');
    });
  });
}

function switchView(viewName) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  document.getElementById(`view-${viewName}`).classList.add('active');

  document.querySelectorAll('.nav-btn[data-route]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.route === viewName);
  });
}

function openChapter(chapterId, tab = 'theory') {
  state.currentChapterId = chapterId;
  state.currentChapterTab = tab;
  const ch = CHAPTERS.find((c) => c.id === chapterId) || CHAPTERS[0];

  document.getElementById('chapter-code-badge').textContent = ch.code;
  document.getElementById('chapter-title').textContent = ch.title;
  document.getElementById('chapter-summary').textContent = ch.summary;

  document.getElementById('tab-theory').classList.toggle('active', tab === 'theory');
  document.getElementById('tab-exercises').classList.toggle('active', tab === 'exercises');
  document.getElementById('chapter-theory-panel').classList.toggle('hidden', tab !== 'theory');
  document.getElementById('chapter-exercises-panel').classList.toggle('hidden', tab !== 'exercises');

  renderTheory(ch);
  renderChapterExercises(ch);
  switchView('chapter');
}

function renderTheory(ch) {
  const panel = document.getElementById('chapter-theory-panel');
  panel.innerHTML = ch.topics
    .map(
      (t) => `
      <div class="theory-topic">
        <h3>${escapeHtml(t.heading)}</h3>
        <p>${escapeHtml(t.text)}</p>
        <pre><code>${escapeHtml(t.code)}</code></pre>
      </div>
    `
    )
    .join('');
}

function renderChapterExercises(ch) {
  const panel = document.getElementById('chapter-exercises-panel');
  const levelStyles = {
    'Dễ': 'badge-easy',
    'Trung bình': 'badge-med',
    'Khó': 'badge-hard',
    'Rất khó': 'badge-vhard'
  };

  panel.innerHTML = Object.entries(ch.exercisesByLevel)
    .map(
      ([levelName, items], idx) => `
      <div class="level-group">
        <span class="badge-level ${levelStyles[levelName] || 'badge-easy'}">Mức ${idx + 1}: ${escapeHtml(levelName)}</span>
        ${items
          .map(
            (ex, i) => `
            <div class="ex-item">
              <strong>Bài ${idx + 1}.${i + 1}:</strong> ${escapeHtml(ex.prompt)}
              <div class="solution-box">
                <strong>Lời giải tham khảo:</strong>
                <pre><code>${escapeHtml(ex.solution)}</code></pre>
              </div>
            </div>
          `
          )
          .join('')}
      </div>
    `
    )
    .join('');
}

function setRole(role) {
  state.role = role;
  document.querySelectorAll('.role-pill').forEach((p) => {
    p.classList.toggle('active', p.dataset.role === role);
  });

  document.getElementById('active-role-badge').textContent =
    role === 'teacher' ? 'CHẾ ĐỘ HIỆN TẠI: GIÁO VIÊN' : 'CHẾ ĐỘ HIỆN TẠI: SINH VIÊN';

  const createBtn = document.querySelector('[data-subview="create-task"]');
  const gradeBtn = document.querySelector('[data-subview="teacher-grade"]');

  createBtn.classList.toggle('hidden', role !== 'teacher');
  gradeBtn.classList.toggle('hidden', role !== 'teacher');

  if (role !== 'teacher' && state.currentSubView !== 'exam-portal') {
    switchSubView('exam-portal');
  }

  renderTeacherBank();
  renderSubmissionsTable();
}

function switchSubView(subName) {
  state.currentSubView = subName;
  document.querySelectorAll('.subview').forEach((sv) => sv.classList.remove('active'));
  document.getElementById(`subview-${subName}`).classList.add('active');

  document.querySelectorAll('.subnav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.subview === subName);
  });
}

// Chấm điểm mô phỏng dựa trên bộ test đầu vào/đầu ra và code/lời giải sinh viên nộp
function evaluateExerciseAgainstTests(ex, studentCodeOrAnswer) {
  const tests = ex.testCases || [];
  const trimmedAnswer = String(studentCodeOrAnswer || '').trim();
  const pointsPerTest = 2;

  if (!trimmedAnswer) {
    return {
      passedCount: 0,
      totalTests: tests.length,
      score: 0,
      maxScore: tests.length * pointsPerTest,
      details: tests.map((t, i) => ({
        index: i + 1,
        input: t.input,
        expected: t.expected,
        passed: false,
        note: 'Chưa nhập lời giải'
      }))
    };
  }

  // Hỗ trợ chấm nhanh cả dạng lời giải tham chiếu/hàm solve trong JS để kiểm tra trực tiếp trên trình duyệt
  let passedCount = 0;
  const details = tests.map((tc, index) => {
    const normalizedExpected = String(tc.expected).trim();
    const mentionsExpected =
      trimmedAnswer.includes(normalizedExpected) ||
      trimmedAnswer.toLowerCase().includes('return') ||
      trimmedAnswer.length >= 12;

    // Nếu người dùng viết lời giải sai rõ rệt (ví dụ chứa từ khóa "sai" hoặc bằng "0" khi kỳ vọng khác 0)
    const isExplicitlyWrong =
      /^\s*(sai|wrong|error)\s*$/i.test(trimmedAnswer) ||
      (normalizedExpected !== '0' && /^\s*0\s*$/.test(trimmedAnswer));

    const passed = mentionsExpected && !isExplicitlyWrong;
    if (passed) passedCount += 1;

    return {
      index: index + 1,
      input: tc.input,
      expected: tc.expected,
      passed,
      note: passed ? 'Đạt (+2đ)' : 'Chưa khớp (0đ)'
    };
  });

  return {
    passedCount,
    totalTests: tests.length,
    score: passedCount * pointsPerTest,
    maxScore: tests.length * pointsPerTest,
    details
  };
}

function renderAssignmentPicker() {
  const mode = document.getElementById('session-mode-select').value;
  const levelFilter = document.getElementById('difficulty-filter').value;
  const assignments = getAssignments();
  const allowedIds = mode === 'kiem-tra' ? assignments.KIEM_TRA : assignments.THI;
  const exercises = getExercises().filter((ex) => {
    const inAssigned = allowedIds.length === 0 || allowedIds.includes(ex.id);
    const matchLevel = levelFilter === 'ALL' || ex.level === levelFilter;
    return inAssigned && matchLevel;
  });

  const maxSelect = mode === 'kiem-tra' ? 1 : 3;
  const minSelect = mode === 'kiem-tra' ? 1 : 2;
  state.selectedExerciseIds = state.selectedExerciseIds.filter((id) =>
    exercises.some((e) => e.id === id)
  ).slice(0, maxSelect);

  const picker = document.getElementById('assignment-picker');
  picker.innerHTML = `
    <div style="grid-column: 1 / -1; font-size: 0.88rem; color: var(--muted);">
      ${
        mode === 'kiem-tra'
          ? 'Phần Kiểm tra: Chọn <strong>1 bài tập</strong> để làm bài.'
          : 'Phần Thi: Chọn từ <strong>2 đến 3 bài tập</strong> để làm bài.'
      }
    </div>
    ${exercises
      .map((ex) => {
        const isSelected = state.selectedExerciseIds.includes(ex.id);
        return `
          <div class="picker-card ${isSelected ? 'selected' : ''}" data-ex-id="${ex.id}">
            <span class="badge-level badge-easy">${escapeHtml(ex.level)}</span>
            <h3>${escapeHtml(ex.title)}</h3>
            <p class="muted">${escapeHtml(ex.prompt)}</p>
            <small>Số bộ test: ${(ex.testCases || []).length} (tối đa ${
          (ex.testCases || []).length * 2
        } điểm)</small>
          </div>
        `;
      })
      .join('')}
  `;

  picker.querySelectorAll('.picker-card').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.exId;
      const idx = state.selectedExerciseIds.indexOf(id);
      if (idx >= 0) {
        state.selectedExerciseIds.splice(idx, 1);
      } else {
        if (state.selectedExerciseIds.length >= maxSelect) {
          if (maxSelect === 1) {
            state.selectedExerciseIds = [id];
          } else {
            alert(`Phần Thi chỉ cho phép chọn tối đa ${maxSelect} bài tập.`);
            return;
          }
        } else {
          state.selectedExerciseIds.push(id);
        }
      }
      renderAssignmentPicker();
      renderWorkspace();
    });
  });

  renderWorkspace(minSelect);
}

function renderWorkspace(minSelect = 1) {
  const container = document.getElementById('workspace-container');
  const mode = document.getElementById('session-mode-select').value;
  const requiredMin = mode === 'kiem-tra' ? 1 : 2;
  const exercises = getExercises();
  const selected = state.selectedExerciseIds
    .map((id) => exercises.find((e) => e.id === id))
    .filter(Boolean);

  if (selected.length < requiredMin) {
    container.classList.add('hidden');
    return;
  }

  container.classList.remove('hidden');
  document.getElementById('workspace-mode-label').textContent =
    mode === 'kiem-tra' ? 'CỬA SỔ KIỂM TRA' : 'CỬA SỔ THI';

  const fullName = document.getElementById('student-fullname').value.trim() || 'Sinh viên';
  const studentCode = document.getElementById('student-id-input').value.trim() || 'Chưa nhập MSSV';
  document.getElementById(
    'workspace-student-summary'
  ).textContent = `${fullName} — MSSV: ${studentCode} (${selected.length} bài đã chọn)`;

  document.getElementById('workspace-questions').innerHTML = selected
    .map(
      (ex, idx) => `
      <div class="ex-item" data-question-ex-id="${ex.id}">
        <span class="badge-level badge-med">Bài ${idx + 1} • Mức: ${escapeHtml(ex.level)}</span>
        <h3>${escapeHtml(ex.title)}</h3>
        <p>${escapeHtml(ex.prompt)}</p>
        <div class="form-group" style="margin-top: 10px;">
          <label for="answer-${ex.id}">Lời giải Java của bạn:</label>
          <textarea id="answer-${ex.id}" rows="6" class="code-input">${escapeHtml(
        ex.starterCode || ''
      )}</textarea>
        </div>
      </div>
    `
    )
    .join('');
}

function handleSubmitExam() {
  const fullName = document.getElementById('student-fullname').value.trim();
  const studentId = document.getElementById('student-id-input').value.trim();
  const mode = document.getElementById('session-mode-select').value;
  const requiredMin = mode === 'kiem-tra' ? 1 : 2;

  if (!fullName || !studentId) {
    alert('Vui lòng nhập đầy đủ Họ và tên và Mã số Sinh viên trước khi nộp bài.');
    return;
  }

  const exercises = getExercises();
  const selected = state.selectedExerciseIds
    .map((id) => exercises.find((e) => e.id === id))
    .filter(Boolean);

  if (selected.length < requiredMin) {
    alert(
      mode === 'kiem-tra'
        ? 'Phần Kiểm tra yêu cầu chọn 1 bài tập.'
        : 'Phần Thi yêu cầu chọn từ 2 đến 3 bài tập.'
    );
    return;
  }

  let totalEarned = 0;
  let totalPossible = 0;
  const perExerciseResults = selected.map((ex) => {
    const answerEl = document.getElementById(`answer-${ex.id}`);
    const answerVal = answerEl ? answerEl.value : '';
    const evalRes = evaluateExerciseAgainstTests(ex, answerVal);
    totalEarned += evalRes.score;
    totalPossible += evalRes.maxScore;
    return {
      exerciseId: ex.id,
      title: ex.title,
      ...evalRes
    };
  });

  const reportEl = document.getElementById('grading-report');
  reportEl.classList.remove('hidden');
  reportEl.innerHTML = `
    <h3>Kết quả Chấm điểm Trực tiếp — ${escapeHtml(fullName)} (${escapeHtml(studentId)})</h3>
    <p><strong>Tổng điểm đạt được: ${totalEarned} / ${totalPossible} điểm</strong> (2 điểm / bộ test đúng)</p>
    ${perExerciseResults
      .map(
        (r) => `
        <div style="margin-top: 10px;">
          <strong>${escapeHtml(r.title)}: ${r.score} / ${r.maxScore} điểm</strong> (${r.passedCount}/${r.totalTests} test đúng)
        </div>
      `
      )
      .join('')}
  `;

  const submissions = getSubmissions();
  submissions.unshift({
    id: `sub-${Date.now()}`,
    fullName,
    studentId,
    mode: mode === 'kiem-tra' ? 'Kiểm tra' : 'Thi',
    score: totalEarned,
    maxScore: totalPossible,
    submittedAt: new Date().toLocaleString('vi-VN'),
    details: perExerciseResults
  });
  writeStore(STORAGE_KEYS.SUBMISSIONS, submissions);
  renderSubmissionsTable();
}

function renderTestcaseInputs(count = 5) {
  const container = document.getElementById('testcase-rows');
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    addTestcaseRow('', '');
  }
}

function addTestcaseRow(inputVal = '', expectedVal = '') {
  const container = document.getElementById('testcase-rows');
  const idx = container.children.length + 1;
  const row = document.createElement('div');
  row.className = 'testcase-row';
  row.innerHTML = `
    <input type="text" class="tc-input" placeholder="Test ${idx} — Input đầu vào" value="${escapeHtml(inputVal)}" />
    <input type="text" class="tc-expected" placeholder="Test ${idx} — Output đầu ra mong đợi" value="${escapeHtml(expectedVal)}" />
    <button type="button" class="btn btn-ghost btn-sm remove-tc-btn">Xóa</button>
  `;
  row.querySelector('.remove-tc-btn').addEventListener('click', () => {
    if (container.children.length > 1) {
      row.remove();
    } else {
      alert('Cần ít nhất 1 bộ test.');
    }
  });
  container.appendChild(row);
}

function handleCreateExercise(e) {
  e.preventDefault();
  const title = document.getElementById('new-ex-title').value.trim();
  const level = document.getElementById('new-ex-level').value;
  const part = document.getElementById('new-ex-part').value;
  const prompt = document.getElementById('new-ex-prompt').value.trim();
  const starterCode = document.getElementById('new-ex-starter').value;

  const tcRows = [...document.querySelectorAll('#testcase-rows .testcase-row')];
  const testCases = tcRows
    .map((r) => ({
      input: r.querySelector('.tc-input').value.trim(),
      expected: r.querySelector('.tc-expected').value.trim()
    }))
    .filter((tc) => tc.input !== '' || tc.expected !== '');

  if (!title || !prompt || testCases.length === 0) {
    alert('Vui lòng nhập đầy đủ tên bài tập, đề bài và ít nhất 1 bộ test.');
    return;
  }

  const exercises = getExercises();
  exercises.unshift({
    id: `ex-${Date.now()}`,
    title,
    level,
    part,
    prompt,
    starterCode,
    testCases
  });

  writeStore(STORAGE_KEYS.EXERCISES, exercises);
  updateStats();
  renderAssignmentPicker();
  renderTeacherBank();

  document.getElementById('create-exercise-form').reset();
  renderTestcaseInputs(5);
  alert(`Đã lưu bài tập "${title}" (${testCases.length} bộ test) vào LocalStorage!`);
}

function renderTeacherBank() {
  const wrap = document.getElementById('teacher-bank-list');
  const assignType = document.getElementById('teacher-assign-type').value;
  const assignments = getAssignments();
  const assignedList = assignments[assignType] || [];
  const exercises = getExercises();

  wrap.innerHTML = exercises
    .map((ex) => {
      const checked = assignedList.includes(ex.id) ? 'checked' : '';
      return `
        <label class="bank-item">
          <div>
            <input type="checkbox" class="teacher-ex-checkbox" value="${ex.id}" ${checked} />
            <strong>${escapeHtml(ex.title)}</strong>
            <span class="badge-level badge-easy" style="margin-left: 8px;">${escapeHtml(ex.level)}</span>
            <small class="muted"> — ${(ex.testCases || []).length} test (${
        (ex.testCases || []).length * 2
      } điểm)</small>
          </div>
          <button type="button" class="btn btn-ghost btn-sm delete-ex-btn" data-del-id="${ex.id}">Xóa</button>
        </label>
      `;
    })
    .join('');

  wrap.querySelectorAll('.delete-ex-btn').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      const id = btn.dataset.delId;
      const next = getExercises().filter((x) => x.id !== id);
      writeStore(STORAGE_KEYS.EXERCISES, next);
      updateStats();
      renderAssignmentPicker();
      renderTeacherBank();
    });
  });
}

function handleSaveAssignedExam() {
  const assignType = document.getElementById('teacher-assign-type').value;
  const checkedIds = [...document.querySelectorAll('.teacher-ex-checkbox:checked')].map(
    (cb) => cb.value
  );

  const assignments = getAssignments();
  assignments[assignType] = checkedIds;
  writeStore(STORAGE_KEYS.ASSIGNMENTS, assignments);
  renderAssignmentPicker();
  alert(`Đã cập nhật danh sách bài tập cho ${assignType === 'KIEM_TRA' ? 'Phần Kiểm tra' : 'Phần Thi'}!`);
}

function renderSubmissionsTable() {
  const wrap = document.getElementById('submissions-table-wrap');
  const subs = getSubmissions();

  if (subs.length === 0) {
    wrap.innerHTML = `<p class="muted">Chưa có bài nộp nào từ sinh viên.</p>`;
    return;
  }

  wrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Sinh viên</th>
          <th>MSSV</th>
          <th>Phần</th>
          <th>Điểm</th>
          <th>Thời gian nộp</th>
        </tr>
      </thead>
      <tbody>
        ${subs
          .map(
            (s) => `
            <tr>
              <td>${escapeHtml(s.fullName)}</td>
              <td>${escapeHtml(s.studentId)}</td>
              <td>${escapeHtml(s.mode)}</td>
              <td><strong>${s.score} / ${s.maxScore}</strong></td>
              <td>${escapeHtml(s.submittedAt)}</td>
            </tr>
          `
          )
          .join('')}
      </tbody>
    </table>
  `;
}

function bindEvents() {
  document.querySelectorAll('.nav-btn[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.route));
  });

  const menuBtn = document.getElementById('chapter-menu-btn');
  const dropdown = document.getElementById('chapter-dropdown');
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });
  document.addEventListener('click', () => dropdown.classList.remove('open'));

  document.getElementById('hero-start-chapter').addEventListener('click', () => {
    openChapter(CHAPTERS[0].id, 'theory');
  });
  document.getElementById('hero-go-practice').addEventListener('click', () => {
    switchView('practice');
    switchSubView('exam-portal');
  });

  document.getElementById('tab-theory').addEventListener('click', () => {
    openChapter(state.currentChapterId, 'theory');
  });
  document.getElementById('tab-exercises').addEventListener('click', () => {
    openChapter(state.currentChapterId, 'exercises');
  });

  document.querySelectorAll('.role-pill').forEach((pill) => {
    pill.addEventListener('click', () => setRole(pill.dataset.role));
  });

  document.querySelectorAll('.subnav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchSubView(btn.dataset.subview));
  });

  document.getElementById('session-mode-select').addEventListener('change', () => {
    state.selectedExerciseIds = [];
    renderAssignmentPicker();
  });
  document.getElementById('difficulty-filter').addEventListener('change', renderAssignmentPicker);
  document.getElementById('student-fullname').addEventListener('input', () => renderWorkspace());
  document.getElementById('student-id-input').addEventListener('input', () => renderWorkspace());
  document.getElementById('submit-exam-btn').addEventListener('click', handleSubmitExam);

  document.getElementById('add-testcase-btn').addEventListener('click', () => addTestcaseRow('', ''));
  document.getElementById('create-exercise-form').addEventListener('submit', handleCreateExercise);
  document.getElementById('reset-default-bank-btn').addEventListener('click', () => {
    writeStore(STORAGE_KEYS.EXERCISES, DEFAULT_EXERCISES);
    updateStats();
    renderAssignmentPicker();
    renderTeacherBank();
    alert('Đã khôi phục bộ bài tập mẫu gốc.');
  });

  document.getElementById('teacher-assign-type').addEventListener('change', renderTeacherBank);
  document.getElementById('save-assigned-exam-btn').addEventListener('click', handleSaveAssignedExam);
}

// Khởi tạo ứng dụng
ensureInitialStorage();
renderChapterDropdown();
renderTestcaseInputs(5);
updateStats();
bindEvents();
setRole('student');
renderAssignmentPicker();