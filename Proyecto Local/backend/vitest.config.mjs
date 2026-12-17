export default {
  test: {
    globals: true,
    environment: 'node',
    include: ['src/tests/**/*.test.js'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: [
        'src/components/COMP-07_RepositorioDatos/calculoDecimal.js',
        'src/components/COMP-08_GestorDocumentalPDF/gestorPDF.js',
        'src/middleware/autenticacionYRBAC.js',
        'src/middleware/validadorIntegridad.js',
      ],
    },
  },
};
