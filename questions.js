// questions.js

const questionBank = {
    "c": {
        easy: [
            // Topics: Variables, IO, Operators, Conditions, Loops, Patterns
            { code: `int x = 5;\nprintf("%d", x++);`, opts: ["5", "6", "4", "Error"], ans: "5", hint: "Post-increment returns value first." },
            { code: `int a=5, b=2;\nprintf("%d", a%b);`, opts: ["1", "2", "2.5", "0"], ans: "1", hint: "Modulus operator returns remainder." },
            { code: `int x = 10;\nif(x > 5)\n  printf("A");`, opts: ["A", "Nothing", "Error", "10"], ans: "A", hint: "Condition is true." },
            { code: `int i;\nfor(i=0; i<3; i++) {\n  printf("%d", i);\n}`, opts: ["012", "123", "0 1 2", "Error"], ans: "012", hint: "Loop runs from 0 to 2." },
            { code: `int x = 4;\nprintf("%d", x>5);`, opts: ["0", "1", "True", "False"], ans: "0", hint: "Relational operators return 0 or 1." },
            { code: `char c = 'A';\nprintf("%c", c+1);`, opts: ["B", "A", "66", "Error"], ans: "B", hint: "Char arithmetic works on ASCII." },
            { code: `int x = 5;\nfloat y = x;\nprintf("%.1f", y);`, opts: ["5.0", "5", "0.0", "Error"], ans: "5.0", hint: "Implicit type conversion." },
            { code: `int a=5, b=10, temp;\ntemp=a; a=b; b=temp;\nprintf("%d %d", a, b);`, opts: ["10 5", "5 10", "10 10", "5 5"], ans: "10 5", hint: "Swapping logic." },
            { code: `printf("%d", 10/3);`, opts: ["3", "3.33", "4", "Error"], ans: "3", hint: "Integer division." },
            { code: `int x = 5;\nif(x = 0) printf("Yes");\nelse printf("No");`, opts: ["No", "Yes", "Error", "Nothing"], ans: "No", hint: "Assignment inside if sets x to 0 (false)." },
            { code: `int a = 10, b = 5;\nprintf("%d", a==b);`, opts: ["0", "1", "5", "10"], ans: "0", hint: "Equality check returns 0 (false)." },
            { code: `int x = 2;\nswitch(x) {\n  case 1: printf("1"); break;\n  case 2: printf("2"); break;\n  default: printf("0");\n}`, opts: ["2", "1", "0", "Error"], ans: "2", hint: "Switch case match." },
            { code: `int i=0;\nwhile(i<2) {\n  printf("%d", i);\n  i++;\n}`, opts: ["01", "12", "0", "Infinite"], ans: "01", hint: "While loop execution." },
            { code: `int x = 10;\nprintf("%d", --x);`, opts: ["9", "10", "11", "Error"], ans: "9", hint: "Pre-decrement." },
            { code: `int x = 5;\nprintf("%d", x && 0);`, opts: ["0", "1", "5", "Error"], ans: "0", hint: "Logical AND with 0 is always 0." },
            { code: `int a = 5;\nif(a)\n  printf("True");`, opts: ["True", "False", "Error", "Nothing"], ans: "True", hint: "In C, non-zero is true." },
            { code: `int x = 15;\nprintf("%d", x/10);`, opts: ["1", "1.5", "5", "Error"], ans: "1", hint: "Integer division truncates." },
            { code: `int a = 5, b = 10;\nprintf("%d", a<b && a>0);`, opts: ["1", "0", "True", "Error"], ans: "1", hint: "Both conditions true." },
            { code: `int a = 5, b = 10;\nprintf("%d", a>b || b>0);`, opts: ["1", "0", "True", "Error"], ans: "1", hint: "One condition true." },
            { code: `int a = 0;\nprintf("%d", !a);`, opts: ["1", "0", "Error", "-1"], ans: "1", hint: "Logical NOT of 0 is 1." },
        ],
        medium: [
            // Topics: Pointers, Functions, Arrays, Scope, Recursion
            { code: `int arr[] = {1,2,3};\nprintf("%d", arr[2]);`, opts: ["3", "2", "1", "Error"], ans: "3", hint: "Array indexing starts at 0." },
            { code: `int x = 5;\nint *p = &x;\nprintf("%d", *p);`, opts: ["5", "Address", "Error", "p"], ans: "5", hint: "Dereferencing pointer." },
            { code: `void add(int a, int b) { printf("%d", a+b); }\nint main() { add(2,3); }`, opts: ["5", "Error", "2", "3"], ans: "5", hint: "Function call." },
            { code: `int x = 10;\n{\n  int x = 20;\n  printf("%d", x);\n}`, opts: ["20", "10", "Error", "30"], ans: "20", hint: "Scope rules - local variable." },
            { code: `int a = 5;\nint *p = &a;\nprintf("%d", *p + 1);`, opts: ["6", "5", "Address+1", "Error"], ans: "6", hint: "Dereference then add." },
            { code: `int a[] = {1,2,3};\nint *p = a;\np++;\nprintf("%d", *p);`, opts: ["2", "1", "3", "Error"], ans: "2", hint: "Pointer arithmetic." },
            { code: `int x = 5;\nprintf("%d", sizeof(x));`, opts: ["4", "2", "8", "5"], ans: "4", hint: "Size of int is usually 4 bytes." },
            { code: `int a = 5, b = 10;\nswap(&a, &b); // Assume definition\nprintf("%d %d", a, b);`, opts: ["10 5", "5 10", "Error", "5 5"], ans: "10 5", hint: "Call by reference swaps values." },
            { code: `int arr[2][2] = {{1,2},{3,4}};\nprintf("%d", arr[0][1]);`, opts: ["2", "1", "3", "4"], ans: "2", hint: "2D array access." },
            { code: `char s[] = "Hello";\nprintf("%c", s[0]);`, opts: ["H", "Hello", "Error", "e"], ans: "H", hint: "String is char array." },
            { code: `int x = 10;\nint *p = &x;\n*p = 20;\nprintf("%d", x);`, opts: ["20", "10", "Address", "Error"], ans: "20", hint: "Modifying value via pointer." },
            { code: `int a = 5;\nint b = a++ + ++a;\nprintf("%d", b);`, opts: ["Undefined", "12", "11", "13"], ans: "Undefined", hint: "Undefined behavior in C." },
            { code: `int x = 10;\nif(x > 5) {\n  int x = 20;\n  printf("%d", x);\n}`, opts: ["20", "10", "Error", "30"], ans: "20", hint: "Block scope shadows outer variable." },
            { code: `void show() {\n  static int x = 0;\n  x++;\n  printf("%d", x);\n}\nshow(); show();`, opts: ["12", "11", "01", "Error"], ans: "12", hint: "Static variables retain value." },
            { code: `int x = 5;\nprintf("%d", x & 1);`, opts: ["1", "0", "5", "4"], ans: "1", hint: "Bitwise AND checks odd/even." },
        ],
        hard: [
            // Topics: Memory, DSA basics, Bit Manipulation, Files
            { code: `int *p = malloc(sizeof(int));\n*p = 10;\nfree(p);\nprintf("%d", *p);`, opts: ["Undefined", "10", "0", "Error"], ans: "Undefined", hint: "Dangling pointer access." },
            { code: `int a = 1;\nprintf("%d", a << 2);`, opts: ["4", "1", "2", "8"], ans: "4", hint: "Bitwise left shift multiply by 2^n." },
            { code: `int x = 5;\nprintf("%d", x >> 1);`, opts: ["2", "5", "1", "0"], ans: "2", hint: "Bitwise right shift divide by 2." },
            { code: `int arr[5] = {1,2};\nprintf("%d", arr[3]);`, opts: ["0", "Garbage", "Error", "2"], ans: "0", hint: "Partial initialization sets rest to 0." },
            { code: `int (*p)(int);`, opts: ["Pointer to function", "Function returning pointer", "Pointer to int", "Error"], ans: "Pointer to function", hint: "Advanced pointer declaration." },
            { code: `int a = 10, b = 20;\nint *arr[2] = {&a, &b};\nprintf("%d", *arr[1]);`, opts: ["20", "10", "Address", "Error"], ans: "20", hint: "Array of pointers." },
            { code: `int x = 5;\nif(fork() == 0) printf("C");\nelse printf("P");`, opts: ["PC or CP", "C", "P", "Error"], ans: "PC or CP", hint: "Fork creates child process (OS concept)." },
            { code: `int x = 0x0F;\nprintf("%d", x);`, opts: ["15", "0", "Error", "OF"], ans: "15", hint: "Hexadecimal representation." },
            { code: `int a[] = {1,2,3};\nprintf("%lu", sizeof(a)/sizeof(a[0]));`, opts: ["3", "12", "4", "Error"], ans: "3", hint: "Calculate array size." },
        ]
    },
    "cpp": {
        easy: [
            // Topics: IO, Variables, Operators, References
            { code: `int x = 5;\ncout << x++;`, opts: ["5", "6", "4", "Error"], ans: "5", hint: "Post-increment." },
            { code: `string s = "Hi";\ns += "!";\ncout << s;`, opts: ["Hi!", "Hi", "Error", "!"], ans: "Hi!", hint: "String concatenation." },
            { code: `int a = 5;\nint &r = a;\nr = 10;\ncout << a;`, opts: ["10", "5", "Error", "Address"], ans: "10", hint: "Reference variable." },
            { code: `int x = 5;\ncout << (x > 3 ? "Y" : "N");`, opts: ["Y", "N", "1", "Error"], ans: "Y", hint: "Ternary operator." },
            { code: `int i;\nfor(i=0; i<2; i++) cout << i;`, opts: ["01", "12", "0", "Error"], ans: "01", hint: "Loop logic." },
            { code: `int x = 10;\ncout << x/3;`, opts: ["3", "3.33", "4", "Error"], ans: "3", hint: "Integer division." },
            { code: `bool b = false;\ncout << !b;`, opts: ["1", "0", "True", "False"], ans: "1", hint: "Boolean logic." },
            { code: `int x = 5;\ncout << x+x;`, opts: ["10", "5", "xx", "Error"], ans: "10", hint: "Arithmetic." },
            { code: `string s = "Test";\ncout << s.length();`, opts: ["4", "5", "Error", "Test"], ans: "4", hint: "String length function." },
            { code: `int a = 5;\ncout << sizeof(a);`, opts: ["4", "5", "2", "Error"], ans: "4", hint: "Size of int." },
        ],
        medium: [
            // Topics: OOP, Vectors, Recursion, Templates
            { code: `vector<int> v;\nv.push_back(1);\nv.push_back(2);\ncout << v.size();`, opts: ["2", "1", "Error", "0"], ans: "2", hint: "Vector size." },
            { code: `class A { public: int x; };\nA obj;\nobj.x = 5;\ncout << obj.x;`, opts: ["5", "0", "Error", "Garbage"], ans: "5", hint: "Class object access." },
            { code: `void swap(int &a, int &b) {\n  int t=a; a=b; b=t;\n}\nint main() {\n  int x=1, y=2;\n  swap(x,y);\n  cout << x;\n}`, opts: ["2", "1", "Error", "3"], ans: "2", hint: "Pass by reference." },
            { code: `try { throw 10; }\ncatch(int e) { cout << e; }`, opts: ["10", "Error", "Nothing", "throw"], ans: "10", hint: "Exception handling." },
            { code: `int arr[] = {1,2,3};\nfor(int i: arr) cout << i;`, opts: ["123", "Error", "012", "321"], ans: "123", hint: "Range-based for loop." },
            { code: `int a = 5;\nint *p = &a;\ncout << *p;`, opts: ["5", "Address", "Error", "p"], ans: "5", hint: "Pointers in C++." },
            { code: `class A { public: void show() { cout << "A"; } };\nA obj;\nobj.show();`, opts: ["A", "show", "Error", "obj"], ans: "A", hint: "Method calling." },
            { code: `map<int, string> m;\nm[1] = "Hi";\ncout << m[1];`, opts: ["Hi", "1", "Error", "0"], ans: "Hi", hint: "STL Map usage." },
        ],
        hard: [
            // Topics: Polymorphism, STL Algos, Memory, Templates
            { code: `class A { public: virtual void f() { cout << "A"; } };\nclass B: public A { public: void f() { cout << "B"; } };\nA *a = new B();\na->f();`, opts: ["B", "A", "Error", "AB"], ans: "B", hint: "Virtual function polymorphism." },
            { code: `int x = 5;\ncout << x++ << " " << ++x;`, opts: ["Undefined", "5 7", "6 6", "5 6"], ans: "Undefined", hint: "Unsequenced modifications." },
            { code: `vector<int> v = {1,2,3};\nsort(v.begin(), v.end(), greater<int>());\ncout << v[0];`, opts: ["3", "1", "2", "Error"], ans: "3", hint: "STL sort descending." },
            { code: `template<typename T>\nT add(T a, T b) { return a+b; }\ncout << add(1, 2);`, opts: ["3", "12", "Error", "1.5"], ans: "3", hint: "Template function instantiation." },
            { code: `unique_ptr<int> p(new int(10));\ncout << *p;`, opts: ["10", "Address", "Error", "0"], ans: "10", hint: "Smart pointer." },
            { code: `set<int> s;\ns.insert(1); s.insert(1);\ncout << s.size();`, opts: ["1", "2", "Error", "0"], ans: "1", hint: "Set stores unique elements." },
        ]
    },
    "java": {
        easy: [
            // Topics: Variables, Operators, Basic IO
            { code: `int x = 5;\nSystem.out.println(x++);`, opts: ["5", "6", "4", "Error"], ans: "5", hint: "Post-increment." },
            { code: `String s = "123";\nSystem.out.println(s + 1);`, opts: ["1231", "124", "Error", "123"], ans: "1231", hint: "String concatenation." },
            { code: `int[] arr = new int[2];\nSystem.out.println(arr[0]);`, opts: ["0", "null", "Error", "Garbage"], ans: "0", hint: "Default value of int array." },
            { code: `boolean b = false;\nSystem.out.println(!b);`, opts: ["true", "false", "Error", "1"], ans: "true", hint: "Logical NOT." },
            { code: `int x = 5;\nif(x > 3) System.out.println("Y");`, opts: ["Y", "Nothing", "Error", "false"], ans: "Y", hint: "If condition." },
            { code: `int x = 10;\nSystem.out.println(x/3);`, opts: ["3", "3.0", "3.33", "Error"], ans: "3", hint: "Integer arithmetic." },
            { code: `double d = 5.5;\nint x = (int)d;\nSystem.out.println(x);`, opts: ["5", "5.5", "Error", "6"], ans: "5", hint: "Explicit casting." },
            { code: `int x = 5;\nSystem.out.println(x%2);`, opts: ["1", "0", "2.5", "5"], ans: "1", hint: "Modulus." },
            { code: `String s = "Java";\nSystem.out.println(s.length());`, opts: ["4", "5", "Error", "3"], ans: "4", hint: "String length method." },
            { code: `int x = 5;\nint y = 10;\nSystem.out.println(x==y);`, opts: ["false", "true", "Error", "0"], ans: "false", hint: "Equality check." },
        ],
        medium: [
            // Topics: OOP, Arrays, Strings, Exceptions
            { code: `String s = new String("Hi");\nSystem.out.println(s == "Hi");`, opts: ["false", "true", "Error", "0"], ans: "false", hint: "String reference comparison." },
            { code: `int[] arr = {1,2,3};\nfor(int i : arr) System.out.print(i);`, opts: ["123", "012", "Error", "null"], ans: "123", hint: "For-each loop." },
            { code: `try { int x = 5/0; }\ncatch(Exception e) { System.out.print("E"); }\nfinally { System.out.print("F"); }`, opts: ["EF", "E", "F", "Error"], ans: "EF", hint: "Exception flow." },
            { code: `class A { int x; }\npublic class Main {\n  public static void main(String[] a) {\n    A obj = new A();\n    System.out.println(obj.x);\n  }\n}`, opts: ["0", "null", "Error", "Garbage"], ans: "0", hint: "Default values for instance vars." },
            { code: `String s = "Hello";\nSystem.out.println(s.substring(0, 2));`, opts: ["He", "Hel", "el", "Error"], ans: "He", hint: "Substring (start, end)."}, 
            { code: `int x = 10;\nSystem.out.println(Integer.toBinaryString(x));`, opts: ["1010", "10", "101", "2"], ans: "1010", hint: "Wrapper class utility." },
            { code: `class Parent { void show() {} }\nclass Child extends Parent { void show() {} }\n// Concept`, opts: ["Overriding", "Overloading", "Error", "None"], ans: "Overriding", hint: "Method overriding concept." },
            { code: `int a = 10;\nSystem.out.println(a >> 2);`, opts: ["2", "10", "40", "Error"], ans: "2", hint: "Bitwise right shift." },
        ],
        hard: [
            // Topics: Threads, Collections, Polymorphism, Inner Classes
            { code: `ArrayList<Integer> list = new ArrayList<>();\nlist.add(1);\nlist.add(2);\nSystem.out.println(list.get(1));`, opts: ["2", "1", "Error", "null"], ans: "2", hint: "ArrayList index access." },
            { code: `Map<String, Integer> m = new HashMap<>();\nm.put("A", 1);\nSystem.out.println(m.get("B"));`, opts: ["null", "0", "Error", "null"], ans: "null", hint: "HashMap returns null for missing keys." },
            { code: `class A { static int x=5; }\nclass B extends A { static int x=10; }\nA a = new B();\nSystem.out.println(a.x);`, opts: ["5", "10", "Error", "0"], ans: "5", hint: "Static binding (hiding)." },
            { code: `Set<String> set = new HashSet<>();\nset.add("A"); set.add("A");\nSystem.out.println(set.size());`, opts: ["1", "2", "Error", "0"], ans: "1", hint: "Set uniqueness." },
            { code: `interface I { void run(); }\nclass A implements I { public void run() {} }`, opts: ["Valid", "Invalid", "Error", "Private"], ans: "Valid", hint: "Interface implementation." },
            { code: `int x = 1;\nsynchronized(this) { x++; }`, opts: ["Thread Safe", "Slow", "Error", "None"], ans: "Thread Safe", hint: "Synchronization block." },
        ]
    },
    "python": {
        easy: [
            // Topics: Variables, Lists, Loops, Operators
            { code: `x = [1, 2, 3]\nprint(x[-1])`, opts: ["3", "1", "Error", "2"], ans: "3", hint: "Negative indexing." },
            { code: `print(2 ** 3)`, opts: ["8", "6", "9", "5"], ans: "8", hint: "Exponentiation." },
            { code: `x = "Hello"\nprint(x[1:3])`, opts: ["el", "He", "ell", "Hell"], ans: "el", hint: "Slicing." },
            { code: `def f(x=5):\n  return x+1\nprint(f())`, opts: ["6", "5", "Error", "None"], ans: "6", hint: "Default argument." },
            { code: `a = 5\nb = a\nprint(a is b)`, opts: ["True", "False", "5", "Error"], ans: "True", hint: "Identity check for integers." },
            { code: `print(type([]))`, opts: ["list", "array", "dict", "class"], ans: "list", hint: "Type function." },
            { code: `x = 10\nif x > 5:\n  print("A")\nelse:\n  print("B")`, opts: ["A", "B", "AB", "Nothing"], ans: "A", hint: "If-else." },
            { code: `for i in range(3):\n  print(i, end="")`, opts: ["012", "123", "0 1 2", "Error"], ans: "012", hint: "Range loop." },
            { code: `print(10 // 3)`, opts: ["3", "3.0", "1", "Error"], ans: "3", hint: "Floor division." },
            { code: `x = [1,2]\nx.append(3)\nprint(len(x))`, opts: ["3", "2", "Error", "1"], ans: "3", hint: "List append." },
            { code: `x = 5\nprint(x % 2 == 0)`, opts: ["False", "True", "0", "1"], ans: "False", hint: "Boolean expression." },
            { code: `print("Hi" * 2)`, opts: ["HiHi", "Hi 2", "Error", "Hi2"], ans: "HiHi", hint: "String multiplication." },
            { code: `x = {"a":1}\nprint(x.get("b"))`, opts: ["None", "Error", "0", "null"], ans: "None", hint: "Dictionary get returns None." },
            { code: `x = (1, 2)\nprint(type(x))`, opts: ["tuple", "list", "set", "int"], ans: "tuple", hint: "Tuple syntax." },
            { code: `x = 5\nif x:\n  print("Y")`, opts: ["Y", "Nothing", "Error", "0"], ans: "Y", hint: "Truthiness." },
        ],
        medium: [
            // Topics: Recursion, Advanced Lists, Scope, Strings
            { code: `x = [1, 2, 3]\ny = x\ny.append(4)\nprint(len(x))`, opts: ["4", "3", "Error", "1"], ans: "4", hint: "List reference." },
            { code: `def func(l=[]):\n  l.append(1)\n  return l\nprint(func())\nprint(func())`, opts: ["[1] [1, 1]", "[1] [1]", "Error", "[1] []"], ans: "[1] [1, 1]", hint: "Mutable default argument trap." },
            { code: `x = 10\ndef f():\n  global x\n  x = 20\nf()\nprint(x)`, opts: ["20", "10", "Error", "None"], ans: "20", hint: "Global keyword." },
            { code: `try:\n  raise ValueError("E")\nexcept:\n  print("Caught")`, opts: ["Caught", "E", "Error", "Nothing"], ans: "Caught", hint: "Exception handling." },
            { code: `print([x for x in range(5) if x%2==0])`, opts: ["[0, 2, 4]", "[1, 3]", "[0, 1, 2, 3, 4]", "[]"], ans: "[0, 2, 4]", hint: "List comprehension." },
            { code: `s = "abc"\nprint(s[::-1])`, opts: ["cba", "abc", "Error", "a"], ans: "cba", hint: "Reverse slicing." },
            { code: `def f(a, b=[]):\n  b.append(a)\n  return b\nprint(f(1))`, opts: ["[1]", "1", "Error", "[1, 1]"], ans: "[1]", hint: "Mutable default arg (first call)." },
            { code: `x = lambda a: a*2\nprint(x(5))`, opts: ["10", "5", "lambda", "Error"], ans: "10", hint: "Lambda function." },
            { code: `x = {1, 2, 2, 3}\nprint(len(x))`, opts: ["3", "4", "Error", "2"], ans: "3", hint: "Set removes duplicates." },
        ],
        hard: [
            // Topics: Decorators, Generators, OOP, DSA basics
            { code: `class A: pass\na = A()\nprint(type(a).__name__)`, opts: ["A", "object", "type", "Error"], ans: "A", hint: "Reflection." },
            { code: `x = [1, 2, 3]\nprint(x[10:])`, opts: ["[]", "Error", "None", "[3]"], ans: "[]", hint: "Slicing handles out of range." },
            { code: `def gen():\n  yield 1\n  yield 2\ng = gen()\nprint(next(g))`, opts: ["1", "2", "Error", "yield"], ans: "1", hint: "Generators yield values." },
            { code: `class A:\n  def __init__(self):\n    self.__x = 1\nprint(A().__x)`, opts: ["Error", "1", "None", "_A__x"], ans: "Error", hint: "Name mangling (private var)." },
            { code: `def d(f):\n  def w():\n    return f() + 1\n  return w\n@d\ndef f(): return 0\nprint(f())`, opts: ["1", "0", "Error", "2"], ans: "1", hint: "Decorators add functionality." },
            { code: `import threading\ndef f(): print("T")\nt = threading.Thread(target=f)\nt.start()`, opts: ["T", "Error", "Thread Object", "None"], ans: "T", hint: "Threading execution (simplified)." },
            { code: `f = open("f.txt", "w")\nprint(f.closed)\nf.close()\nprint(f.closed)`, opts: ["False True", "True True", "Error", "False False"], ans: "False True", hint: "File handling state." },
        ]
    }
};