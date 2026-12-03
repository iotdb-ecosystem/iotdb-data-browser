const storage = require('./localDataStore.js')
const { IoTDB } = require('./iotdb')
const IoTDBBrowser = require('./iotdb-browser')

function newLinkForm() {
  return { name: '', host: '', port: '18080', user: '', password: '', backend: 'iotdb', scheme: 'http', model: 'table' }
}

new Vue({
    el: '#app',
    components: { IotdbBrowser: IoTDBBrowser },
    mounted: function () {
      this.links = storage.getLinks()
    },
    data: function() {
      return {
        loadingLinks: false,
        drawer: true,
        addLinkDialog: false,
        linkForm: newLinkForm(),

        addDBDialogLinkKey:0,
        addDBDialog:false,
        addDBname:"",

        links:[],
        theLink:{}, //当前连接
        theDB: "" //当前数据库
      }
    },
    methods: {
      profileKey: storage.linkKey,
      async iotdbClient(link) {
        if (link.password == null) {
          const result = await this.$prompt('请输入 ' + link.name + ' 的 IoTDB 密码', '连接', { inputType: 'password' })
          this.$set(link, 'password', result.value)
          storage.rememberPassword(link, result.value)
        }
        const client = new IoTDB(link)
        if (!link.version) this.$set(link, 'version', await client.getVersion())
        return client
      },
      async iotdbAction(link, action) {
        this.loadingLinks = true
        try { await action(await this.iotdbClient(link)) }
        catch (err) {
          if (err && err.message) {
            if (/HTTP 401|IoTDB 600:/.test(err.message)) {
              storage.rememberPassword(link, undefined)
              this.$set(link, 'password', undefined)
            }
            this.$message.error(err.message)
          }
        } finally { this.loadingLinks = false }
      },
      async addIoTDBLink() {
        const link = { ...this.linkForm }
        try {
          const client = new IoTDB(link)
          await client.databases()
          link.version = await client.getVersion()
          storage.AddALink(link)
          this.cancelAddLink()
          this.links = storage.getLinks()
        } catch (err) { this.$message.error(err.message) }
      },
      beforeClosedrawer(){
        if(this.theDB){
          this.drawer = false
        } else {
          this.$message({
            message: '请选择数据库',
            type: 'warning',
            duration:1000
          });
        }
      },
      cancelAddLink() {
        this.addLinkDialog = false
        //清空表单
        this.linkForm = newLinkForm()
      },
      confirmAddLink() {
        return this.addIoTDBLink()
      },
      deleteLink(key, linkName){
        this.$confirm('确认删除连接' + linkName + "吗？")
        .then(_ => {
          storage.deleteALink(key)
          this.links = storage.getLinks()
          this.$message({
            message: '删除成功',
            type: 'success',
            duration:500
          });
        })
        .catch(_ => {
          this.$message({
            message: '操作已取消',
            type: 'warning',
            duration:500
          });
        });
      },
      freshDB(key){
        let theLink = this.links[key]
        if (!theLink) return
        return this.iotdbAction(theLink, async client => this.$set(theLink, 'dbs', await client.databases()))
      },
      addDB(key){
        this.addDBDialogLinkKey = key
        this.addDBDialog = true
        this.addDBname = ""
      },
      postaddDB(){
        let theLink = this.links[this.addDBDialogLinkKey]
        if (!theLink) return
        let name = this.addDBname.trim()
        if (!name) {
          this.$message({
            message: '请填写内容',
            type: 'warning',
            duration:1000
          });
          return
        }
        return this.iotdbAction(theLink, async client => {
          await client.databaseDDL('CREATE', name)
          this.addDBDialog = false
          this.$set(theLink, 'dbs', await client.databases())
        })
      },
      deleteDB(link, dbName){
        this.$confirm('确认删除数据库' + dbName + "吗？")
        .then(_ => {
          return this.iotdbAction(link, async client => {
            await client.databaseDDL('DROP', dbName)
            if (this.theDB === dbName && this.profileKey(this.theLink) === this.profileKey(link)) {
              this.theDB = ''; this.theLink = {}
            }
            this.$set(link, 'dbs', await client.databases())
          })
        })
        .catch(_ => {
          this.$message({
            message: '操作已取消',
            type: 'warning',
            duration:1000
          });
        });
      },
      alartDB(link, dbName){
        this.theLink = link
        this.theDB = dbName
        this.drawer = false
      }
    }
})
