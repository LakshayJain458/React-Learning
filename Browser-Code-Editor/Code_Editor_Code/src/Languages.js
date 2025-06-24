export const LANGUAGE_VERSIONS = {
  javascript: "18.15.0",
  typescript: "5.0.3",
  python: "3.10.0",
  java: "15.0.2",
  csharp: "6.12.0",
  php: "8.2.3",
  "c++": "10.2.0",
};

export const CODE_SNIPPETS = {
  javascript: `
function greet(name) {
  console.log(\`Hello, \${name}!\`);
}

greet("Alex");
  `.trim(),

  typescript: `
type Params = {
  name: string;
};

function greet(data: Params) {
  console.log(\`Hello, \${data.name}!\`);
}

greet({ name: "Alex" });
  `.trim(),

  python: `
def greet(name):
  print(f"Hello, {name}!")

greet("Alex")
  `.trim(),

  java: `
public class HelloWorld {
  public static void main(String[] args) {
    System.out.println("Hello, Alex!");
  }
}
  `.trim(),

  csharp: `
using System;

namespace HelloWorld
{
  class Program
  {
    static void Main(string[] args)
    {
      Console.WriteLine("Hello, Alex!");
    }
  }
}
  `.trim(),

  php: `
<?php

$name = 'Alex';
echo "Hello, $name!";
  `.trim(),

  "c++": `
#include <iostream>
using namespace std;

int main() {
  cout << "Hello, Alex!" << endl;
  return 0;
}
  `.trim(),
};
